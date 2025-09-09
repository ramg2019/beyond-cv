-- Beyond CV Database Schema for Supabase (Fixed Version)
-- Execute these commands in the Supabase SQL Editor

-- Create profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT,
    last_name TEXT,
    full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
    avatar_url TEXT,
    phone TEXT,
    date_of_birth DATE,
    country TEXT,
    city TEXT,
    profession TEXT,
    company TEXT,
    linkedin_url TEXT,
    website_url TEXT,
    bio TEXT,
    subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'premium', 'enterprise')),
    subscription_expires_at TIMESTAMPTZ,
    email_verified BOOLEAN DEFAULT FALSE,
    profile_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user_cvs table (stores CV data)
CREATE TABLE IF NOT EXISTS public.user_cvs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'Mi CV',
    cv_data JSONB NOT NULL DEFAULT '{}',
    template_name TEXT DEFAULT 'modern',
    status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    is_public BOOLEAN DEFAULT FALSE,
    public_url TEXT UNIQUE,
    download_count INTEGER DEFAULT 0,
    last_downloaded_at TIMESTAMPTZ,
    version INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    
    -- Add indexes for better performance
    CONSTRAINT user_cvs_user_id_title_unique UNIQUE (user_id, title)
);

-- Create cv_templates table (predefined templates)
CREATE TABLE IF NOT EXISTS public.cv_templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    display_name TEXT NOT NULL,
    description TEXT,
    category TEXT DEFAULT 'general',
    preview_image_url TEXT,
    css_styles JSONB DEFAULT '{}',
    html_structure TEXT,
    is_premium BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    usage_count INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create cv_analytics table (track usage and downloads)
CREATE TABLE IF NOT EXISTS public.cv_analytics (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    cv_id UUID REFERENCES public.user_cvs(id) ON DELETE CASCADE,
    action TEXT NOT NULL CHECK (action IN ('created', 'updated', 'downloaded', 'shared', 'viewed')),
    metadata JSONB DEFAULT '{}',
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create user_sessions table (track user sessions)
CREATE TABLE IF NOT EXISTS public.user_sessions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    session_token TEXT UNIQUE NOT NULL,
    ip_address INET,
    user_agent TEXT,
    expires_at TIMESTAMPTZ NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create feedback table (user feedback and support)
CREATE TABLE IF NOT EXISTS public.feedback (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    type TEXT DEFAULT 'general' CHECK (type IN ('bug', 'feature', 'general', 'support')),
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    status TEXT DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
    admin_response TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create notification_preferences table
CREATE TABLE IF NOT EXISTS public.notification_preferences (
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email_marketing BOOLEAN DEFAULT TRUE,
    email_updates BOOLEAN DEFAULT TRUE,
    email_tips BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default CV templates
INSERT INTO public.cv_templates (name, display_name, description, category, is_premium) VALUES
('modern', 'Moderno', 'Diseño limpio y minimalista perfecto para profesionales de tecnología', 'tech', false),
('classic', 'Clásico', 'Formato tradicional ideal para sectores corporativos y conservadores', 'corporate', false),
('creative', 'Creativo', 'Diseño innovador para profesionales creativos y diseñadores', 'creative', false),
('executive', 'Ejecutivo', 'Elegante y sofisticado para roles de liderazgo y gerencia', 'executive', true),
('academic', 'Académico', 'Formato especializado para profesores e investigadores', 'education', true),
('startup', 'Startup', 'Dinámico y moderno para empresas emergentes y startups', 'tech', true)
ON CONFLICT (name) DO NOTHING;

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
DROP TRIGGER IF EXISTS update_profiles_updated_at ON public.profiles;
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_cvs_updated_at ON public.user_cvs;
CREATE TRIGGER update_user_cvs_updated_at BEFORE UPDATE ON public.user_cvs
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_cv_templates_updated_at ON public.cv_templates;
CREATE TRIGGER update_cv_templates_updated_at BEFORE UPDATE ON public.cv_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_feedback_updated_at ON public.feedback;
CREATE TRIGGER update_feedback_updated_at BEFORE UPDATE ON public.feedback
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to generate public URL for CVs
CREATE OR REPLACE FUNCTION generate_cv_public_url()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.is_public = TRUE AND NEW.public_url IS NULL THEN
        NEW.public_url = 'cv-' || substr(NEW.id::text, 1, 8) || '-' || substr(md5(NEW.user_id::text), 1, 6);
    ELSIF NEW.is_public = FALSE THEN
        NEW.public_url = NULL;
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for public URL generation
DROP TRIGGER IF EXISTS generate_cv_public_url_trigger ON public.user_cvs;
CREATE TRIGGER generate_cv_public_url_trigger BEFORE INSERT OR UPDATE ON public.user_cvs
    FOR EACH ROW EXECUTE FUNCTION generate_cv_public_url();

-- Function to create user profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, first_name, last_name, avatar_url)
    VALUES (
        NEW.id,
        NEW.email,
        NEW.raw_user_meta_data->>'first_name',
        NEW.raw_user_meta_data->>'last_name',
        NEW.raw_user_meta_data->>'avatar_url'
    )
    ON CONFLICT (id) DO UPDATE SET
        email = EXCLUDED.email,
        first_name = COALESCE(EXCLUDED.first_name, public.profiles.first_name),
        last_name = COALESCE(EXCLUDED.last_name, public.profiles.last_name),
        avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        updated_at = NOW();
    
    INSERT INTO public.notification_preferences (user_id)
    VALUES (NEW.id)
    ON CONFLICT (user_id) DO NOTHING;
    
    RETURN NEW;
END;
$$ language 'plpgsql' SECURITY DEFINER;

-- Create trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_cvs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cv_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notification_preferences ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Drop existing CV policies
DROP POLICY IF EXISTS "Users can view own CVs" ON public.user_cvs;
DROP POLICY IF EXISTS "Users can create own CVs" ON public.user_cvs;
DROP POLICY IF EXISTS "Users can update own CVs" ON public.user_cvs;
DROP POLICY IF EXISTS "Users can delete own CVs" ON public.user_cvs;

-- User CVs policies
CREATE POLICY "Users can view own CVs" ON public.user_cvs
    FOR SELECT USING (auth.uid() = user_id OR is_public = true);

CREATE POLICY "Users can create own CVs" ON public.user_cvs
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own CVs" ON public.user_cvs
    FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own CVs" ON public.user_cvs
    FOR DELETE USING (auth.uid() = user_id);

-- Drop existing analytics policies
DROP POLICY IF EXISTS "Users can view own analytics" ON public.cv_analytics;
DROP POLICY IF EXISTS "Anyone can insert analytics" ON public.cv_analytics;

-- CV Analytics policies
CREATE POLICY "Users can view own analytics" ON public.cv_analytics
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert analytics" ON public.cv_analytics
    FOR INSERT WITH CHECK (true);

-- Drop existing session policies
DROP POLICY IF EXISTS "Users can view own sessions" ON public.user_sessions;
DROP POLICY IF EXISTS "Users can manage own sessions" ON public.user_sessions;

-- User Sessions policies
CREATE POLICY "Users can view own sessions" ON public.user_sessions
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage own sessions" ON public.user_sessions
    FOR ALL USING (auth.uid() = user_id);

-- Drop existing feedback policies
DROP POLICY IF EXISTS "Users can view own feedback" ON public.feedback;
DROP POLICY IF EXISTS "Users can create feedback" ON public.feedback;
DROP POLICY IF EXISTS "Users can update own feedback" ON public.feedback;

-- Feedback policies
CREATE POLICY "Users can view own feedback" ON public.feedback
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create feedback" ON public.feedback
    FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update own feedback" ON public.feedback
    FOR UPDATE USING (auth.uid() = user_id);

-- Drop existing notification policies
DROP POLICY IF EXISTS "Users can manage own notification preferences" ON public.notification_preferences;

-- Notification preferences policies
CREATE POLICY "Users can manage own notification preferences" ON public.notification_preferences
    FOR ALL USING (auth.uid() = user_id);

-- CV Templates are public (read-only for users)
DROP POLICY IF EXISTS "Anyone can view templates" ON public.cv_templates;
CREATE POLICY "Anyone can view templates" ON public.cv_templates
    FOR SELECT USING (is_active = true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_created_at ON public.profiles(created_at);
CREATE INDEX IF NOT EXISTS idx_user_cvs_user_id ON public.user_cvs(user_id);
CREATE INDEX IF NOT EXISTS idx_user_cvs_created_at ON public.user_cvs(created_at);
CREATE INDEX IF NOT EXISTS idx_user_cvs_public_url ON public.user_cvs(public_url) WHERE public_url IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_cv_analytics_user_id ON public.cv_analytics(user_id);
CREATE INDEX IF NOT EXISTS idx_cv_analytics_action ON public.cv_analytics(action);
CREATE INDEX IF NOT EXISTS idx_cv_analytics_created_at ON public.cv_analytics(created_at);
CREATE INDEX IF NOT EXISTS idx_feedback_user_id ON public.feedback(user_id);
CREATE INDEX IF NOT EXISTS idx_feedback_status ON public.feedback(status);

-- Create views for common queries
DROP VIEW IF EXISTS public.user_dashboard_summary;
CREATE VIEW public.user_dashboard_summary AS
SELECT 
    p.id,
    p.full_name,
    p.email,
    p.subscription_tier,
    COUNT(cv.id) as total_cvs,
    COUNT(CASE WHEN cv.status = 'published' THEN 1 END) as published_cvs,
    COALESCE(SUM(cv.download_count), 0) as total_downloads,
    MAX(cv.updated_at) as last_cv_update
FROM public.profiles p
LEFT JOIN public.user_cvs cv ON p.id = cv.user_id
GROUP BY p.id, p.full_name, p.email, p.subscription_tier;

-- Popular templates view
DROP VIEW IF EXISTS public.popular_templates;
CREATE VIEW public.popular_templates AS
SELECT 
    t.*,
    COUNT(cv.id) as usage_count_actual,
    COALESCE(AVG(CASE WHEN a.action = 'downloaded' THEN 1.0 ELSE 0.0 END), 0) as download_rate
FROM public.cv_templates t
LEFT JOIN public.user_cvs cv ON t.name = cv.template_name
LEFT JOIN public.cv_analytics a ON cv.id = a.cv_id
WHERE t.is_active = true
GROUP BY t.id, t.name, t.display_name, t.description, t.category, t.preview_image_url, t.css_styles, t.html_structure, t.is_premium, t.is_active, t.usage_count, t.created_at, t.updated_at
ORDER BY usage_count_actual DESC, t.created_at DESC;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT SELECT ON public.cv_templates TO anon;

-- Grant select on views
GRANT SELECT ON public.user_dashboard_summary TO authenticated;
GRANT SELECT ON public.popular_templates TO anon, authenticated;

-- Add comments
COMMENT ON TABLE public.profiles IS 'Extended user profile information';
COMMENT ON TABLE public.user_cvs IS 'User-created CV documents with templates and data';
COMMENT ON TABLE public.cv_templates IS 'Available CV templates for users to choose from';
COMMENT ON TABLE public.cv_analytics IS 'Analytics and usage tracking for CVs';
COMMENT ON TABLE public.user_sessions IS 'Active user sessions for security tracking';
COMMENT ON TABLE public.feedback IS 'User feedback and support requests';
COMMENT ON TABLE public.notification_preferences IS 'User notification settings';

-- Final message
SELECT 'Beyond CV Database Setup Complete! 🎉' as message;