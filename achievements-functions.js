// ======================== ACHIEVEMENTS FUNCTIONS ========================

// Show achievement examples panel
function showAchievementExamples(button) {
    const experienceItem = button.closest('.experience-item');
    const examplesArea = experienceItem.querySelector('.achievement-examples-area');
    examplesArea.style.display = 'block';
    
    console.log('📖 Showing achievement examples panel');
}

// Add sample achievement to textarea
function addSampleAchievement(button) {
    const experienceItem = button.closest('.experience-item');
    const textarea = experienceItem.querySelector('textarea[name="jobAchievements[]"]');
    
    // Sample achievements pool
    const sampleAchievements = [
        'Aumenté la eficiencia del equipo en un 25% implementando nuevas metodologías de trabajo',
        'Reduje costos operativos en $50,000 anuales mediante optimización de procesos',
        'Lideré un proyecto que generó $200,000 en ingresos adicionales en 8 meses',
        'Mejoré la satisfacción del cliente del 85% al 96% implementando un nuevo sistema de atención',
        'Capacité a 15 colaboradores, resultando en 3 promociones internas en 6 meses',
        'Desarrollé una estrategia que incrementó las ventas territoriales en 30% durante mi primer año'
    ];
    
    // Select random achievement
    const randomAchievement = sampleAchievements[Math.floor(Math.random() * sampleAchievements.length)];
    
    // Get current content
    const currentContent = textarea.value.trim();
    
    // Add achievement with bullet point
    const newAchievement = `• ${randomAchievement}`;
    const updatedContent = currentContent ? `${currentContent}\n${newAchievement}` : newAchievement;
    
    // Update textarea
    textarea.value = updatedContent;
    
    console.log('✅ Added sample achievement');
    showSimpleNotification('Logro de ejemplo agregado', 'success');
}

// Generate custom achievements using AI (with fallback)
async function generateCustomAchievements(button) {
    const experienceItem = button.closest('.experience-item');
    const jobTitleInput = experienceItem.querySelector('input[name="jobTitle[]"]');
    const companyInput = experienceItem.querySelector('input[name="company[]"]');
    const textarea = experienceItem.querySelector('textarea[name="jobAchievements[]"]');
    
    const jobTitle = jobTitleInput?.value?.trim() || '';
    const company = companyInput?.value?.trim() || '';
    
    if (!jobTitle && !company) {
        alert('Por favor completa el puesto de trabajo o la empresa para generar logros personalizados.');
        return;
    }
    
    // Show loading
    button.disabled = true;
    button.innerHTML = '🔄 Generando...';
    
    try {
        console.log(`🎯 Generating achievements for: ${jobTitle} at ${company}`);
        
        // Try OpenAI API first, then fallback to local generation
        let achievements;
        try {
            achievements = await generateAchievementsWithOpenAI(jobTitle, company);
        } catch (apiError) {
            console.log('⚠️ OpenAI failed, using local generation:', apiError.message);
            achievements = generateAchievementsLocal(jobTitle, company);
        }
        
        // Get current content
        const currentContent = textarea.value.trim();
        
        // Format achievements with bullet points
        const formattedAchievements = achievements.map(ach => `• ${ach}`);
        const newContent = formattedAchievements.join('\n');
        const updatedContent = currentContent ? `${currentContent}\n${newContent}` : newContent;
        
        // Update textarea
        textarea.value = updatedContent;
        
        console.log(`✅ Added ${achievements.length} custom achievements`);
        showSimpleNotification(`${achievements.length} logros generados con IA`, 'success');
        
    } catch (error) {
        console.error('❌ Error generating achievements:', error);
        alert('Error al generar logros. Inténtalo de nuevo o usa los ejemplos.');
    } finally {
        // Restore button
        button.disabled = false;
        button.innerHTML = '🤖 Generar con IA';
    }
}

// Generate achievements using OpenAI API
async function generateAchievementsWithOpenAI(jobTitle, company) {
    const prompt = `Genera 3-4 logros profesionales específicos para el puesto "${jobTitle}" en la empresa "${company}". 
    
    Requisitos:
    - Todos los logros en tiempo PASADO (Incrementé, Desarrollé, Lideré, etc.)
    - Incluir NÚMEROS específicos (porcentajes, cantidades, tiempo)
    - Combinar aspectos cualitativos y cuantitativos
    - Enfocarse en impacto y resultados medibles
    - Máximo 15 palabras por logro
    
    Ejemplos del estilo deseado:
    - Incrementé las ventas regionales en 40% durante mi primer año, superando las metas en $2.3M
    - Lideré un equipo de 8 personas, reduciendo la rotación de personal en 50%
    - Automaticé procesos manuales, ahorrando 30 horas semanales al departamento
    
    Responde solo con los logros, uno por línea, SIN viñetas ni numeración:`;
    
    const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Eres un experto en recursos humanos especializado en redacción de CVs profesionales. Generas logros específicos, medibles y impactantes usando verbos en pasado y números concretos."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            max_tokens: 300,
            temperature: 0.7
        })
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    const achievementsText = data.choices[0].message.content.trim();
    
    // Parse achievements from response
    const achievements = achievementsText
        .split('\n')
        .map(line => line.replace(/^[-•*]\s*/, '').trim())
        .filter(line => line.length > 0)
        .slice(0, 4); // Maximum 4 achievements
    
    return achievements;
}

// Generate achievements using local intelligence
function generateAchievementsLocal(jobTitle, company) {
    console.log('🧠 Generating achievements locally for:', jobTitle);
    
    const profession = detectProfessionFromJobTitle(jobTitle);
    const industry = inferIndustry(jobTitle, company);
    
    // Achievement templates by profession with quantitative and qualitative aspects
    const achievementsByProfession = {
        'tecnologia': [
            'Desarrollé aplicaciones que procesaron más de 1M de transacciones mensuales',
            'Optimicé sistemas existentes, reduciendo el tiempo de respuesta en 65%',
            'Lideré la migración a la nube, generando ahorros de $80K anuales',
            'Automaticé procesos manuales, liberando 40 horas semanales del equipo'
        ],
        'ventas': [
            'Superé la cuota de ventas en 45%, generando $2.8M en ingresos adicionales',
            'Adquirí 120 nuevos clientes corporativos en 18 meses de gestión comercial',
            'Negocié contratos por $650K con una tasa de cierre del 85%',
            'Desarrollé estrategias que aumentaron la retención de clientes al 94%'
        ],
        'marketing': [
            'Incrementé el engagement en redes sociales en 180% durante 8 meses',
            'Lideré campañas que generaron 2,500 leads cualificados trimestralmente',
            'Reduje el costo por adquisición de clientes en 40% mediante optimización',
            'Desarrollé contenidos que alcanzaron 5M de impresiones mensuales'
        ],
        'administracion': [
            'Optimicé procesos administrativos, reduciendo tiempos de gestión en 50%',
            'Implementé sistemas de control que disminuyeron errores en 75%',
            'Coordiné equipos de hasta 15 personas con 98% de cumplimiento de metas',
            'Gestioné presupuestos de $500K manteniendo desviaciones bajo el 3%'
        ],
        'educacion': [
            'Mejoré el rendimiento académico del 85% de mis estudiantes en un ciclo',
            'Implementé metodologías innovadoras que incrementaron la participación en 60%',
            'Desarrollé material educativo utilizado por 12 docentes adicionales',
            'Reduje la deserción escolar en mi curso del 15% al 4% en un año'
        ],
        'salud': [
            'Atendí a más de 500 pacientes mensuales manteniendo 98% de satisfacción',
            'Implementé protocolos que redujeron complicaciones post-operatorias en 30%',
            'Lideré equipos médicos de 8 profesionales en turnos críticos',
            'Capacité a 25 estudiantes de medicina con 100% de aprobación en evaluaciones'
        ],
        'ingenieria': [
            'Diseñé proyectos de infraestructura por valor de $2M en construcción',
            'Reduje costos de materiales en 25% mediante optimización de especificaciones',
            'Supervisé obras que se completaron 2 semanas antes del plazo establecido',
            'Implementé controles de calidad que redujeron defectos en 80%'
        ],
        'general': [
            'Incrementé la eficiencia operativa del área en 35% durante mi gestión',
            'Lideré proyectos multidisciplinarios con equipos de hasta 10 personas',
            'Implementé mejoras que generaron ahorros de $45K anuales para la empresa',
            'Desarrollé procesos que redujeron el tiempo de ejecución en 40%'
        ]
    };
    
    // Select appropriate achievements based on profession
    let selectedAchievements = achievementsByProfession[profession] || achievementsByProfession['general'];
    
    // Add some variety by mixing with general achievements
    if (profession !== 'general') {
        selectedAchievements = [
            ...selectedAchievements.slice(0, 2),
            ...achievementsByProfession['general'].slice(0, 2)
        ];
    }
    
    // Return 3-4 achievements
    return selectedAchievements.slice(0, 3 + Math.floor(Math.random() * 2));
}

// ======================== END ACHIEVEMENTS FUNCTIONS ========================