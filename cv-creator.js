// CV Creator JavaScript - Multi-step form with validation and preview

// Global variables
let currentStep = 1;
const totalSteps = 6;
let cvData = {
    personal: {},
    experience: [],
    education: [],
    technicalSkills: [],
    softSkills: [],
    languages: [],
    certifications: []
};

// AI Suggestions database
const aiSuggestions = {
    1: [
        "Incluye un resumen profesional que destaque tus logros más importantes",
        "Asegúrate de que tu email sea profesional",
        "Agrega enlaces a LinkedIn y tu portfolio si los tienes"
    ],
    2: [
        "Usa verbos de acción como 'desarrollé', 'implementé', 'lideré'",
        "Incluye números y métricas cuando sea posible",
        "Ordena por relevancia, no solo por cronología"
    ],
    3: [
        "Menciona proyectos académicos relevantes si eres recién graduado",
        "Incluye certificaciones junto con tu educación formal",
        "Destaca honores o reconocimientos académicos"
    ],
    4: [
        "Equilibra habilidades técnicas y blandas",
        "Incluye solo habilidades que realmente dominas",
        "Actualiza regularmente según las demandas del mercado"
    ],
    5: [
        "Los idiomas son cada vez más valorados",
        "Las certificaciones técnicas pueden diferenciarte",
        "Incluye hobbies solo si son relevantes para el puesto"
    ],
    6: [
        "Revisa ortografía y gramática cuidadosamente",
        "Asegúrate de que el diseño sea limpio y profesional",
        "Adapta tu CV según el puesto al que apliques"
    ]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 CV Creator initializing...');
    
    initializeForm();
    updateProgress();
    showAISuggestions();
    
    // Add event listeners for skill inputs
    setupSkillInputs();
    
    // Add event listeners for navigation buttons
    setupNavigationButtons();
    
    // Load user data if authenticated (with delay for Supabase initialization)
    setTimeout(() => {
        loadUserData();
    }, 500);
    
    // Load saved data if exists
    loadSavedData();
    
    console.log('✅ CV Creator initialized successfully');
});

// Initialize form functionality
function initializeForm() {
    // Hide all steps except first
    const steps = document.querySelectorAll('.form-step');
    steps.forEach((step, index) => {
        if (index !== 0) {
            step.classList.remove('active');
        }
    });
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Add form change listeners
    addFormListeners();
}

// Setup navigation button event listeners
function setupNavigationButtons() {
    console.log('🔘 Setting up navigation buttons...');
    
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    
    if (nextBtn) {
        console.log('✅ Next button found, adding event listener');
        nextBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🚀 Next button clicked!');
            nextStep();
        });
    } else {
        console.error('❌ Next button not found!');
    }
    
    if (prevBtn) {
        console.log('✅ Previous button found, adding event listener');
        prevBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔙 Previous button clicked!');
            previousStep();
        });
    } else {
        console.error('❌ Previous button not found!');
    }
}

// Setup skill input functionality
function setupSkillInputs() {
    const technicalInput = document.getElementById('technicalSkillInput');
    const softInput = document.getElementById('softSkillInput');
    
    if (technicalInput) {
        technicalInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const skill = this.value.trim();
                if (skill) {
                    addSkill(skill, 'technical');
                    this.value = '';
                }
            }
        });
    }
    
    if (softInput) {
        softInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const skill = this.value.trim();
                if (skill) {
                    addSkill(skill, 'soft');
                    this.value = '';
                }
            }
        });
    }
}

// Add skill to the appropriate category
function addSkill(skillName, type) {
    const container = document.getElementById(type === 'technical' ? 'technicalSkills' : 'softSkills');
    const skillsArray = type === 'technical' ? cvData.technicalSkills : cvData.softSkills;
    
    // Check if skill already exists
    if (skillsArray.includes(skillName)) {
        showNotification('Esta habilidad ya está agregada', 'warning');
        return;
    }
    
    // Add to data
    skillsArray.push(skillName);
    
    // Create skill element
    const skillElement = document.createElement('div');
    skillElement.className = 'selected-skill';
    skillElement.innerHTML = `
        <span>${skillName}</span>
        <button class="remove-skill" onclick="removeSkill('${skillName}', '${type}')">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    container.appendChild(skillElement);
}

// Remove skill
function removeSkill(skillName, type) {
    const skillsArray = type === 'technical' ? cvData.technicalSkills : cvData.softSkills;
    const index = skillsArray.indexOf(skillName);
    
    if (index > -1) {
        skillsArray.splice(index, 1);
        
        // Remove from DOM
        const container = document.getElementById(type === 'technical' ? 'technicalSkills' : 'softSkills');
        const skillElements = container.querySelectorAll('.selected-skill');
        skillElements.forEach(element => {
            if (element.textContent.includes(skillName)) {
                element.remove();
            }
        });
    }
}

// Navigation functions
function nextStep() {
    console.log('=== NextStep clicked ===');
    console.log('Current step:', currentStep);
    
    // Debug: Check form values
    const firstName = document.getElementById('firstName')?.value || '';
    const email = document.getElementById('email')?.value || '';
    console.log('Form values:', { firstName, email });
    
    try {
        const isValid = validateCurrentStep();
        console.log('Step validation result:', isValid);
        
        if (isValid) {
            console.log('✅ Validation passed, saving data and moving to next step...');
            saveCurrentStepData();
            
            if (currentStep < totalSteps) {
                currentStep++;
                console.log('Moving to step:', currentStep);
                showStep(currentStep);
                updateProgress();
                updateNavigationButtons();
                showAISuggestions();
                
                // Special handling for preview step
                if (currentStep === 6) {
                    generatePreview();
                }
                
                showNotification(`Avanzaste al paso ${currentStep}`, 'success');
            }
        } else {
            console.log('❌ Validation failed for step:', currentStep);
        }
    } catch (error) {
        console.error('Error in nextStep:', error);
        showNotification('Error al avanzar al siguiente paso', 'error');
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showStep(currentStep);
        updateProgress();
        updateNavigationButtons();
        showAISuggestions();
    }
}

// Show specific step
function showStep(stepNumber) {
    console.log('Showing step:', stepNumber);
    
    // Hide all steps
    const allSteps = document.querySelectorAll('.form-step');
    console.log('Total steps found:', allSteps.length);
    
    allSteps.forEach((step, index) => {
        step.classList.remove('active');
        console.log(`Step ${index + 1} hidden`);
    });
    
    // Show current step
    const currentStepElement = document.getElementById(`step${stepNumber}`);
    if (currentStepElement) {
        currentStepElement.classList.add('active');
        console.log(`Step ${stepNumber} shown successfully`);
    } else {
        console.error(`Step element step${stepNumber} not found!`);
    }
    
    // Update sidebar navigation
    document.querySelectorAll('.step-item').forEach((item, index) => {
        item.classList.remove('active', 'completed');
        if (index + 1 === stepNumber) {
            item.classList.add('active');
        } else if (index + 1 < stepNumber) {
            item.classList.add('completed');
        }
    });
    
    // Scroll to top
    document.querySelector('.main-content').scrollTo(0, 0);
}

// Update progress bar
function updateProgress() {
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    const percentage = (currentStep / totalSteps) * 100;
    progressFill.style.width = percentage + '%';
    progressText.textContent = `${currentStep} de ${totalSteps} pasos`;
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    prevBtn.style.display = currentStep === 1 ? 'none' : 'flex';
    
    if (currentStep === totalSteps) {
        nextBtn.innerHTML = '<i class="fas fa-check"></i> Finalizar';
        nextBtn.onclick = finalizeCv;
    } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-chevron-right"></i>';
        nextBtn.onclick = nextStep;
    }
}

// Validate current step
function validateCurrentStep() {
    console.log('🔍 validateCurrentStep called');
    console.log('Current step:', currentStep);
    const currentStepElement = document.getElementById(`step${currentStep}`);
    
    if (!currentStepElement) {
        console.error('❌ Step element not found:', `step${currentStep}`);
        return false;
    }
    
    const requiredFields = currentStepElement.querySelectorAll('input[required], select[required], textarea[required]');
    console.log('📋 Required fields found:', requiredFields.length);
    
    let isValid = true;
    let emptyFields = [];
    
    requiredFields.forEach((field, index) => {
        console.log(`Field ${index + 1}: ${field.id || field.name} = "${field.value}" (required: ${field.required})`);
        if (!field.value.trim()) {
            field.style.borderColor = '#ef4444';
            emptyFields.push(field.name || field.id);
            isValid = false;
            console.log(`❌ Empty required field: ${field.id || field.name}`);
        } else {
            field.style.borderColor = '#e5e7eb';
            console.log(`✅ Field OK: ${field.id || field.name}`);
        }
    });
    
    console.log('Generic validation result:', isValid);
    
    if (!isValid) {
        console.log('❌ Empty required fields:', emptyFields);
        showNotification(`Por favor completa los campos: ${emptyFields.join(', ')}`, 'error');
        return false;
    }
    
    // Step-specific validation
    console.log('🎯 Calling step-specific validation for step:', currentStep);
    switch (currentStep) {
        case 1:
            const personalResult = validatePersonalInfo();
            console.log('Personal info validation result:', personalResult);
            return personalResult;
        case 2:
            return validateExperience();
        case 3:
            return validateEducation();
        default:
            return true;
    }
}

// Validate personal information
function validatePersonalInfo() {
    console.log('🏷️ validatePersonalInfo called');
    
    const firstName = document.getElementById('firstName')?.value || '';
    console.log('firstName value:', `"${firstName}"`);
    
    // Only require firstName as absolutely mandatory
    if (!firstName.trim()) {
        console.log('❌ firstName is empty');
        showNotification('Por favor ingresa tu nombre', 'error');
        return false;
    }
    console.log('✅ firstName OK');
    
    const email = document.getElementById('email')?.value || '';
    console.log('email value:', `"${email}"`);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    // Only validate email format if it's provided (but don't require it)
    if (email && !emailRegex.test(email)) {
        console.log('❌ email format invalid');
        showNotification('Por favor ingresa un email válido', 'error');
        return false;
    }
    if (email) {
        console.log('✅ email format OK');
    } else {
        console.log('ℹ️ email empty but optional');
    }
    
    const phone = document.getElementById('phone')?.value || '';
    console.log('phone value:', `"${phone}"`);
    // Only validate phone if it's provided and make it less strict
    if (phone && phone.length < 7) {
        console.log('⚠️ phone too short but not blocking');
        showNotification('Por favor ingresa un número de teléfono válido (mínimo 7 dígitos)', 'warning');
        // Don't block progression for phone
    }
    
    console.log('✅ Personal info validation passed');
    return true;
}

// Validate experience section
function validateExperience() {
    console.log('Validating experience...');
    const experienceItems = document.querySelectorAll('.experience-item');
    
    // Allow proceeding even without experience (for students/entry-level)
    if (experienceItems.length === 0) {
        showNotification('Puedes agregar experiencia laboral o continuar sin ella', 'info');
        return true;
    }
    
    let hasValidExperience = false;
    
    experienceItems.forEach(item => {
        const jobTitle = item.querySelector('input[name="jobTitle[]"]')?.value || '';
        const company = item.querySelector('input[name="company[]"]')?.value || '';
        
        if (jobTitle.trim() && company.trim()) {
            hasValidExperience = true;
        }
    });
    
    // Less strict - allow proceeding with warning
    if (!hasValidExperience) {
        showNotification('Recomendamos agregar al menos una experiencia laboral', 'warning');
        // Still allow proceeding
        return true;
    }
    
    console.log('Experience validation passed');
    return true;
}

// Validate education section
function validateEducation() {
    console.log('Validating education...');
    const educationItems = document.querySelectorAll('.education-item');
    
    // Allow proceeding even without formal education
    if (educationItems.length === 0) {
        showNotification('Puedes agregar formación académica o continuar sin ella', 'info');
        return true;
    }
    
    let hasValidEducation = false;
    
    educationItems.forEach(item => {
        const degree = item.querySelector('input[name="degree[]"]')?.value || '';
        const institution = item.querySelector('input[name="institution[]"]')?.value || '';
        
        if (degree.trim() && institution.trim()) {
            hasValidEducation = true;
        }
    });
    
    // Less strict - allow proceeding with warning
    if (!hasValidEducation) {
        showNotification('Recomendamos agregar al menos una formación académica', 'warning');
        // Still allow proceeding
        return true;
    }
    
    console.log('Education validation passed');
    return true;
}

// Save current step data
function saveCurrentStepData() {
    switch (currentStep) {
        case 1:
            savePersonalInfo();
            break;
        case 2:
            saveExperience();
            break;
        case 3:
            saveEducation();
            break;
        case 5:
            saveAdditionalInfo();
            break;
    }
    
    // Auto-save to localStorage
    localStorage.setItem('cvData', JSON.stringify(cvData));
}

// Save personal information
function savePersonalInfo() {
    cvData.personal = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        address: document.getElementById('address').value,
        linkedin: document.getElementById('linkedin').value,
        website: document.getElementById('website').value,
        professionalSummary: document.getElementById('professionalSummary').value
    };
}

// Save experience data
function saveExperience() {
    cvData.experience = [];
    document.querySelectorAll('.experience-item').forEach(item => {
        const jobTitle = item.querySelector('input[name="jobTitle[]"]').value;
        const company = item.querySelector('input[name="company[]"]').value;
        
        if (jobTitle.trim() && company.trim()) {
            cvData.experience.push({
                jobTitle: jobTitle,
                company: company,
                startDate: item.querySelector('input[name="startDate[]"]').value,
                endDate: item.querySelector('input[name="endDate[]"]').value,
                currentJob: item.querySelector('input[name="currentJob[]"]').checked,
                location: item.querySelector('input[name="location[]"]').value,
                description: item.querySelector('textarea[name="jobDescription[]"]').value
            });
        }
    });
}

// Save education data
function saveEducation() {
    cvData.education = [];
    document.querySelectorAll('.education-item').forEach(item => {
        const degree = item.querySelector('input[name="degree[]"]').value;
        const institution = item.querySelector('input[name="institution[]"]').value;
        
        if (degree.trim() && institution.trim()) {
            cvData.education.push({
                degree: degree,
                institution: institution,
                graduationYear: item.querySelector('input[name="graduationYear[]"]').value,
                grade: item.querySelector('input[name="grade[]"]').value,
                location: item.querySelector('input[name="eduLocation[]"]').value
            });
        }
    });
}

// Save additional information
function saveAdditionalInfo() {
    // Languages
    cvData.languages = [];
    document.querySelectorAll('.language-item').forEach(item => {
        const language = item.querySelector('input[name="language[]"]').value;
        const level = item.querySelector('select[name="languageLevel[]"]').value;
        
        if (language.trim()) {
            cvData.languages.push({
                language: language,
                level: level
            });
        }
    });
    
    // Certifications
    cvData.certifications = [];
    document.querySelectorAll('.certification-item').forEach(item => {
        const certification = item.querySelector('input[name="certification[]"]').value;
        const issuer = item.querySelector('input[name="certificationIssuer[]"]').value;
        
        if (certification.trim()) {
            cvData.certifications.push({
                certification: certification,
                issuer: issuer,
                date: item.querySelector('input[name="certificationDate[]"]').value,
                expiry: item.querySelector('input[name="certificationExpiry[]"]').value
            });
        }
    });
}

// Add new experience item
function addExperience() {
    const container = document.getElementById('experienceContainer');
    const newItem = document.createElement('div');
    newItem.className = 'experience-item';
    newItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Puesto de Trabajo *</label>
                <input type="text" name="jobTitle[]" placeholder="Ej: Desarrollador Senior" required>
            </div>
            <div class="form-group">
                <label>Empresa *</label>
                <input type="text" name="company[]" placeholder="Ej: Tech Solutions Inc." required>
            </div>
            <div class="form-group">
                <label>Fecha de Inicio *</label>
                <input type="month" name="startDate[]" required>
            </div>
            <div class="form-group">
                <label>Fecha de Fin</label>
                <input type="month" name="endDate[]">
                <label class="checkbox-label">
                    <input type="checkbox" name="currentJob[]"> Trabajo actual
                </label>
            </div>
            <div class="form-group full-width">
                <label>Ubicación</label>
                <input type="text" name="location[]" placeholder="Ciudad, País">
            </div>
            <div class="form-group full-width">
                <label>Descripción de Responsabilidades</label>
                <textarea name="jobDescription[]" rows="4" placeholder="• Desarrollé aplicaciones web usando React y Node.js&#10;• Lideré un equipo de 3 desarrolladores junior&#10;• Implementé mejoras que redujeron el tiempo de carga en 40%"></textarea>
            </div>
        </div>
        <button type="button" class="btn-remove-item" onclick="removeExperience(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(newItem);
    
    // Add animation
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 100);
}

// Remove experience item
function removeExperience(button) {
    const item = button.parentElement;
    item.style.transition = 'all 0.3s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// Add new education item
function addEducation() {
    const container = document.getElementById('educationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'education-item';
    newItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Título/Grado *</label>
                <input type="text" name="degree[]" placeholder="Ej: Ingeniería en Sistemas" required>
            </div>
            <div class="form-group">
                <label>Institución *</label>
                <input type="text" name="institution[]" placeholder="Universidad Nacional" required>
            </div>
            <div class="form-group">
                <label>Año de Graduación</label>
                <input type="number" name="graduationYear[]" min="1950" max="2030" placeholder="2023">
            </div>
            <div class="form-group">
                <label>Promedio/Calificación</label>
                <input type="text" name="grade[]" placeholder="9.5/10 o Magna Cum Laude">
            </div>
            <div class="form-group full-width">
                <label>Ubicación</label>
                <input type="text" name="eduLocation[]" placeholder="Ciudad, País">
            </div>
        </div>
        <button type="button" class="btn-remove-item" onclick="removeEducation(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(newItem);
    
    // Add animation
    newItem.style.opacity = '0';
    newItem.style.transform = 'translateY(20px)';
    setTimeout(() => {
        newItem.style.transition = 'all 0.3s ease';
        newItem.style.opacity = '1';
        newItem.style.transform = 'translateY(0)';
    }, 100);
}

// Remove education item
function removeEducation(button) {
    const item = button.parentElement;
    item.style.transition = 'all 0.3s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// Add new language item
function addLanguage() {
    const container = document.getElementById('languageContainer');
    const newItem = document.createElement('div');
    newItem.className = 'language-item';
    newItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Idioma</label>
                <input type="text" name="language[]" placeholder="Inglés">
            </div>
            <div class="form-group">
                <label>Nivel</label>
                <select name="languageLevel[]">
                    <option value="Nativo">Nativo</option>
                    <option value="Fluido">Fluido</option>
                    <option value="Avanzado">Avanzado</option>
                    <option value="Intermedio">Intermedio</option>
                    <option value="Básico">Básico</option>
                </select>
            </div>
        </div>
        <button type="button" class="btn-remove-item" onclick="removeLanguage(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(newItem);
}

// Remove language item
function removeLanguage(button) {
    const item = button.parentElement;
    item.style.transition = 'all 0.3s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// Add new certification item
function addCertification() {
    const container = document.getElementById('certificationContainer');
    const newItem = document.createElement('div');
    newItem.className = 'certification-item';
    newItem.innerHTML = `
        <div class="form-grid">
            <div class="form-group">
                <label>Certificación</label>
                <input type="text" name="certification[]" placeholder="Ej: AWS Certified Solutions Architect">
            </div>
            <div class="form-group">
                <label>Emisor</label>
                <input type="text" name="certificationIssuer[]" placeholder="Amazon Web Services">
            </div>
            <div class="form-group">
                <label>Fecha de Obtención</label>
                <input type="month" name="certificationDate[]">
            </div>
            <div class="form-group">
                <label>Fecha de Vencimiento</label>
                <input type="month" name="certificationExpiry[]">
            </div>
        </div>
        <button type="button" class="btn-remove-item" onclick="removeCertification(this)">
            <i class="fas fa-trash"></i>
        </button>
    `;
    container.appendChild(newItem);
}

// Remove certification item
function removeCertification(button) {
    const item = button.parentElement;
    item.style.transition = 'all 0.3s ease';
    item.style.opacity = '0';
    item.style.transform = 'translateY(-20px)';
    setTimeout(() => {
        item.remove();
    }, 300);
}

// Show AI suggestions
function showAISuggestions() {
    const aiSuggestion = document.getElementById('aiSuggestion');
    const suggestions = aiSuggestions[currentStep];
    
    if (suggestions && suggestions.length > 0) {
        const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
        aiSuggestion.textContent = randomSuggestion;
    }
}

// Generate CV preview
function generatePreview() {
    const preview = document.getElementById('cvPreview');
    const fullName = `${cvData.personal.firstName} ${cvData.personal.lastName}`;
    
    let previewHTML = `
        <div class="cv-preview-content">
            <div class="cv-header-section">
                <h1 class="cv-name">${fullName}</h1>
                <div class="cv-contact">
                    <div class="contact-item">
                        <i class="fas fa-envelope"></i>
                        <span>${cvData.personal.email}</span>
                    </div>
                    <div class="contact-item">
                        <i class="fas fa-phone"></i>
                        <span>${cvData.personal.phone}</span>
                    </div>
                    ${cvData.personal.address ? `
                    <div class="contact-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${cvData.personal.address}</span>
                    </div>` : ''}
                    ${cvData.personal.linkedin ? `
                    <div class="contact-item">
                        <i class="fab fa-linkedin"></i>
                        <span>${cvData.personal.linkedin}</span>
                    </div>` : ''}
                </div>
            </div>
    `;
    
    // Professional Summary
    if (cvData.personal.professionalSummary) {
        previewHTML += `
            <div class="cv-section">
                <h2 class="section-title">Resumen Profesional</h2>
                <p class="summary-text">${cvData.personal.professionalSummary}</p>
            </div>
        `;
    }
    
    // Experience
    if (cvData.experience.length > 0) {
        previewHTML += `
            <div class="cv-section">
                <h2 class="section-title">Experiencia Laboral</h2>
        `;
        
        cvData.experience.forEach(exp => {
            const endDate = exp.currentJob ? 'Presente' : exp.endDate;
            previewHTML += `
                <div class="experience-entry">
                    <div class="entry-header">
                        <h3 class="entry-title">${exp.jobTitle}</h3>
                        <div class="entry-date">${exp.startDate} - ${endDate}</div>
                    </div>
                    <div class="entry-subtitle">${exp.company}${exp.location ? ` • ${exp.location}` : ''}</div>
                    ${exp.description ? `<div class="entry-description">${exp.description.replace(/\n/g, '<br>')}</div>` : ''}
                </div>
            `;
        });
        
        previewHTML += `</div>`;
    }
    
    // Education
    if (cvData.education.length > 0) {
        previewHTML += `
            <div class="cv-section">
                <h2 class="section-title">Educación</h2>
        `;
        
        cvData.education.forEach(edu => {
            previewHTML += `
                <div class="education-entry">
                    <div class="entry-header">
                        <h3 class="entry-title">${edu.degree}</h3>
                        ${edu.graduationYear ? `<div class="entry-date">${edu.graduationYear}</div>` : ''}
                    </div>
                    <div class="entry-subtitle">${edu.institution}${edu.location ? ` • ${edu.location}` : ''}</div>
                    ${edu.grade ? `<div class="entry-grade">Calificación: ${edu.grade}</div>` : ''}
                </div>
            `;
        });
        
        previewHTML += `</div>`;
    }
    
    // Skills
    if (cvData.technicalSkills.length > 0 || cvData.softSkills.length > 0) {
        previewHTML += `
            <div class="cv-section">
                <h2 class="section-title">Habilidades</h2>
        `;
        
        if (cvData.technicalSkills.length > 0) {
            previewHTML += `
                <div class="skills-category">
                    <h4>Habilidades Técnicas</h4>
                    <div class="skills-list">
                        ${cvData.technicalSkills.map(skill => `<span class="skill-item">${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        if (cvData.softSkills.length > 0) {
            previewHTML += `
                <div class="skills-category">
                    <h4>Habilidades Blandas</h4>
                    <div class="skills-list">
                        ${cvData.softSkills.map(skill => `<span class="skill-item">${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        previewHTML += `</div>`;
    }
    
    // Additional sections
    if (cvData.languages.length > 0 || cvData.certifications.length > 0) {
        previewHTML += `<div class="cv-section">`;
        
        // Languages
        if (cvData.languages.length > 0) {
            previewHTML += `
                <h3 class="subsection-title">Idiomas</h3>
                <div class="languages-list">
                    ${cvData.languages.map(lang => `
                        <div class="language-item-preview">
                            <strong>${lang.language}</strong> - ${lang.level}
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        // Certifications
        if (cvData.certifications.length > 0) {
            previewHTML += `
                <h3 class="subsection-title">Certificaciones</h3>
                <div class="certifications-list">
                    ${cvData.certifications.map(cert => `
                        <div class="certification-item-preview">
                            <strong>${cert.certification}</strong>
                            ${cert.issuer ? ` - ${cert.issuer}` : ''}
                            ${cert.date ? ` (${cert.date})` : ''}
                        </div>
                    `).join('')}
                </div>
            `;
        }
        
        previewHTML += `</div>`;
    }
    
    previewHTML += `</div>`;
    
    // Add preview styles
    previewHTML += `
        <style>
            .cv-preview-content {
                font-family: 'Inter', sans-serif;
                line-height: 1.6;
                color: #1f2937;
            }
            
            .cv-name {
                font-size: 2.5rem;
                font-weight: 700;
                color: #4d70eb;
                margin-bottom: 1rem;
                text-align: center;
            }
            
            .cv-contact {
                display: flex;
                flex-wrap: wrap;
                justify-content: center;
                gap: 1rem;
                margin-bottom: 2rem;
                padding-bottom: 1rem;
                border-bottom: 2px solid #e5e7eb;
            }
            
            .contact-item {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                font-size: 0.9rem;
            }
            
            .contact-item i {
                color: #4d70eb;
                width: 16px;
            }
            
            .cv-section {
                margin-bottom: 2rem;
            }
            
            .section-title {
                font-size: 1.5rem;
                font-weight: 700;
                color: #1f2937;
                margin-bottom: 1rem;
                padding-bottom: 0.5rem;
                border-bottom: 2px solid #4d70eb;
            }
            
            .subsection-title {
                font-size: 1.2rem;
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 1rem;
                margin-top: 1.5rem;
            }
            
            .summary-text {
                font-size: 1rem;
                line-height: 1.6;
                text-align: justify;
            }
            
            .experience-entry, .education-entry {
                margin-bottom: 1.5rem;
                padding-bottom: 1rem;
                border-bottom: 1px solid #e5e7eb;
            }
            
            .experience-entry:last-child, .education-entry:last-child {
                border-bottom: none;
            }
            
            .entry-header {
                display: flex;
                justify-content: space-between;
                align-items: flex-start;
                margin-bottom: 0.5rem;
                flex-wrap: wrap;
            }
            
            .entry-title {
                font-size: 1.2rem;
                font-weight: 600;
                color: #1f2937;
                margin: 0;
            }
            
            .entry-date {
                font-size: 0.9rem;
                color: #6b7280;
                font-weight: 500;
            }
            
            .entry-subtitle {
                font-size: 1rem;
                color: #4d70eb;
                font-weight: 500;
                margin-bottom: 0.5rem;
            }
            
            .entry-description {
                font-size: 0.95rem;
                line-height: 1.5;
                color: #374151;
            }
            
            .entry-grade {
                font-size: 0.9rem;
                color: #6b7280;
                font-style: italic;
            }
            
            .skills-category {
                margin-bottom: 1.5rem;
            }
            
            .skills-category h4 {
                font-size: 1.1rem;
                font-weight: 600;
                color: #1f2937;
                margin-bottom: 0.75rem;
            }
            
            .skills-list {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
            
            .skill-item {
                background: linear-gradient(45deg, #4d70eb, #764ba2);
                color: white;
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.9rem;
                font-weight: 500;
            }
            
            .languages-list, .certifications-list {
                display: grid;
                gap: 0.5rem;
            }
            
            .language-item-preview, .certification-item-preview {
                font-size: 0.95rem;
                line-height: 1.4;
            }
            
            @media (max-width: 768px) {
                .cv-name {
                    font-size: 2rem;
                }
                
                .entry-header {
                    flex-direction: column;
                }
                
                .contact-item {
                    font-size: 0.85rem;
                }
            }
        </style>
    `;
    
    preview.innerHTML = previewHTML;
}

// Finalize CV
function finalizeCv() {
    saveCurrentStepData();
    showNotification('¡CV completado! Ahora puedes descargarlo.', 'success');
    
    // Here you would typically send data to backend or generate PDF
    console.log('CV Data:', cvData);
}

// Download CV
function downloadCV(format) {
    showNotification(`Descargando CV en formato ${format.toUpperCase()}...`, 'info');
    
    // Here you would implement the actual download logic
    // For now, we'll just show a notification
    setTimeout(() => {
        showNotification(`CV descargado exitosamente en formato ${format.toUpperCase()}`, 'success');
    }, 2000);
}

// Template selection
document.addEventListener('DOMContentLoaded', function() {
    const templateOptions = document.querySelectorAll('.template-option');
    templateOptions.forEach(option => {
        option.addEventListener('click', function() {
            templateOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            // Here you would apply the template
            showNotification(`Plantilla "${this.textContent}" aplicada`, 'success');
        });
    });
});

// Save progress
function saveProgress() {
    saveCurrentStepData();
    showNotification('Progreso guardado exitosamente', 'success');
}

// Load saved data
// Load user data from authentication if available
async function loadUserData() {
    try {
        console.log('Loading user data...');
        
        // Check if Supabase is available
        if (typeof supabase === 'undefined') {
            console.log('Supabase not available, skipping user data load');
            return;
        }
        
        // Get current user
        const { data: { user }, error } = await supabase.auth.getUser();
        
        if (error) {
            console.log('Error getting user:', error);
            return;
        }
        
        if (user && user.user_metadata) {
            console.log('User found, loading data:', user.user_metadata);
            
            // Fill basic info from user metadata
            const firstNameEl = document.getElementById('firstName');
            const lastNameEl = document.getElementById('lastName');
            const emailEl = document.getElementById('email');
            
            if (firstNameEl && user.user_metadata.first_name) {
                firstNameEl.value = user.user_metadata.first_name;
            }
            
            if (lastNameEl && user.user_metadata.last_name) {
                lastNameEl.value = user.user_metadata.last_name;
            }
            
            if (emailEl && user.email) {
                emailEl.value = user.email;
            }
            
            console.log('User data loaded successfully');
            showNotification('Datos de usuario cargados automáticamente', 'success');
        } else {
            console.log('No user metadata found');
        }
    } catch (error) {
        console.error('Error loading user data:', error);
    }
}

function loadSavedData() {
    const savedData = localStorage.getItem('cvData');
    if (savedData) {
        try {
            cvData = JSON.parse(savedData);
            // Here you would populate the form with saved data
            console.log('Loaded saved data:', cvData);
        } catch (e) {
            console.error('Error loading saved data:', e);
        }
    }
}

// Add form change listeners
function addFormListeners() {
    const form = document.querySelector('.main-content');
    if (form) {
        form.addEventListener('input', function(e) {
            // Auto-save on input changes (debounced)
            clearTimeout(window.autoSaveTimeout);
            window.autoSaveTimeout = setTimeout(() => {
                saveCurrentStepData();
            }, 2000);
        });
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || '#3b82f6';
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .notification-close {
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
    }
    
    .notification-close:hover {
        background: rgba(255, 255, 255, 0.3);
    }
`;
document.head.appendChild(style);

// Modal functions
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// Event listener for save progress button
document.addEventListener('DOMContentLoaded', function() {
    const saveBtn = document.getElementById('saveProgress');
    if (saveBtn) {
        saveBtn.addEventListener('click', saveProgress);
    }
});

// Emergency function to force step advancement (for debugging)
function forceNextStep() {
    console.log('Force advancing to next step');
    if (currentStep < totalSteps) {
        currentStep++;
        showStep(currentStep);
        updateProgress();
        updateNavigationButtons();
        showAISuggestions();
        showNotification(`Forzado avance al paso ${currentStep}`, 'info');
    }
}

// Make navigation functions available globally
window.nextStep = nextStep;
window.previousStep = previousStep;

// Make form functions available globally
window.addSkill = addSkill;
window.removeSkill = removeSkill;
window.addExperience = addExperience;
window.removeExperience = removeExperience;
window.addEducation = addEducation;
window.removeEducation = removeEducation;
window.addLanguage = addLanguage;
window.removeLanguage = removeLanguage;
window.addCertification = addCertification;
window.removeCertification = removeCertification;
window.downloadCV = downloadCV;
window.closeModal = closeModal;

// Make debugging functions available globally
window.forceNextStep = forceNextStep;
window.debugStep1 = function() {
    console.log('=== Step 1 Debug ===');
    console.log('Current step:', currentStep);
    
    const firstName = document.getElementById('firstName');
    const email = document.getElementById('email');
    const step1Element = document.getElementById('step1');
    const nextBtn = document.getElementById('nextBtn');
    
    console.log('Elements found:', {
        firstName: !!firstName,
        email: !!email,
        step1Element: !!step1Element,
        nextBtn: !!nextBtn
    });
    
    if (firstName) {
        console.log('firstName:', { value: firstName.value, required: firstName.required, empty: !firstName.value.trim() });
    }
    
    if (email) {
        console.log('email:', { value: email.value, required: email.required, empty: !email.value.trim() });
    }
    
    if (nextBtn) {
        console.log('nextBtn onclick:', nextBtn.onclick);
        console.log('nextBtn disabled:', nextBtn.disabled);
    }
    
    if (step1Element) {
        const requiredFields = step1Element.querySelectorAll('input[required], select[required], textarea[required]');
        console.log('Required fields found:', requiredFields.length);
        requiredFields.forEach((field, index) => {
            console.log(`Field ${index + 1}:`, field.id || field.name, 'value:', field.value, 'empty:', !field.value.trim());
        });
    }
    
    // Test validation
    console.log('Testing validateCurrentStep():', validateCurrentStep());
    console.log('Testing validatePersonalInfo():', validatePersonalInfo());
    
    console.log('=== End Step 1 Debug ===');
};

// Simple test to bypass all validation
window.testSimpleNext = function() {
    console.log('🧪 Testing simple next step...');
    console.log('Current step before:', currentStep);
    
    if (currentStep < totalSteps) {
        currentStep++;
        console.log('Current step after increment:', currentStep);
        
        showStep(currentStep);
        updateProgress();
        updateNavigationButtons();
        showAISuggestions();
        
        console.log('✅ Simple next completed to step:', currentStep);
        showNotification(`Test: Avanzaste al paso ${currentStep}`, 'success');
    }
};
window.debugCV = {
    currentStep: () => currentStep,
    forceNext: forceNextStep,
    showStep: (step) => showStep(step),
    validateStep: () => validateCurrentStep(),
    nextStep: nextStep,
    debugStep1: window.debugStep1
};

console.log('CV Creator loaded. Debug functions available via window.debugCV');
console.log('Use window.forceNextStep() to skip validation if needed');

console.log('CV Creator loaded successfully! 🚀');