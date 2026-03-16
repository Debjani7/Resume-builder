

const CORRECT_PASSWORD = 'resume2024';
let lastEditedDate = new Date();
let suggestions = {};

document.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
  document.getElementById('password').focus();
});


function handleLogin(event) {
  event.preventDefault();
  const password = document.getElementById('password').value;
  const errorMessage = document.getElementById('errorMessage');

  if (password === CORRECT_PASSWORD) {

    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    lucide.createIcons(); 
  } else {
    
    errorMessage.style.display = 'block';
    document.getElementById('password').value = '';
    document.getElementById('password').focus();
    

    setTimeout(() => {
      errorMessage.style.display = 'none';
    }, 3000);
  }
}


function logout() {
  if (confirm('Are you sure you want to logout? Any unsaved changes will be lost.')) {
    
    document.getElementById('mainApp').style.display = 'none';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('password').value = '';
    
    // Clear all form fields
    const fields = ['name', 'email', 'phone', 'summary', 'experience', 'education', 'skills', 'projects'];
    fields.forEach(field => {
      document.getElementById(field).value = '';
    });
  }
    // Reset analytics
    updateData();
  }

function updateLastEdited() {
  lastEditedDate = new Date();
  const now = new Date();
  const diff = Math.floor((now - lastEditedDate) / 1000);
  
  let timeText = 'Just now';
  if (diff >= 60 && diff < 3600) {
    timeText = `${Math.floor(diff / 60)} minutes ago`;
  } else if (diff >= 3600 && diff < 86400) {
    timeText = `${Math.floor(diff / 3600)} hours ago`;
  } else if (diff >= 86400) {
    timeText = lastEditedDate.toLocaleDateString();
  }
  
  document.getElementById('lastEditedTime').textContent = timeText;
}

// Update last edited time every minute
setInterval(() => {
  const lastEditedElem = document.getElementById('lastEditedTime');
  if (lastEditedElem && document.getElementById('mainApp').style.display === 'block') {
    const now = new Date();
    const diff = Math.floor((now - lastEditedDate) / 1000);
    
    let timeText = 'Just now';
    if (diff >= 60 && diff < 3600) {
      timeText = `${Math.floor(diff / 60)} minutes ago`;
    } else if (diff >= 3600 && diff < 86400) {
      timeText = `${Math.floor(diff / 3600)} hours ago`;
    } else if (diff >= 86400) {
      timeText = lastEditedDate.toLocaleDateString();
    }
    
    lastEditedElem.textContent = timeText;
  }
}, 60000);

function calculateAnalytics() {
  const fields = ['name', 'email', 'phone', 'summary', 'experience', 'education', 'skills', 'projects'];
  const allText = fields.map(f => document.getElementById(f).value).join(' ');
  
  // Calculate word count
  const words = allText.trim().split(/\s+/).filter(word => word.length > 0);
  const wordCount = words.length;
  
  // Calculate character count (including spaces)
  const charCount = allText.length;
  
  // Calculate letter count (alphabetic characters only)
  const letterCount = allText.replace(/[^a-zA-Z]/g, '').length;
  
  // Calculate paragraph count
  const paragraphCount = allText.split(/\n\n+/).filter(p => p.trim()).length;
  
  // Calculate reading time (200 words per minute)
  const readingTime = Math.ceil(wordCount / 200) || 1;

  return { wordCount, charCount, letterCount, paragraphCount, readingTime };
}

function checkDuplicateSkills() {
  const skillsText = document.getElementById('skills').value;
  
  if (!skillsText) {
    document.getElementById('duplicateWarning').style.display = 'none';
    return;
  }

  const skillsArray = skillsText
    .split(/[,\n]/)
    .map(s => s.trim().toLowerCase())
    .filter(s => s.length > 0);
  
  const duplicates = skillsArray.filter((skill, index) => 
    skillsArray.indexOf(skill) !== index
  );
  
  
  const uniqueDuplicates = [...new Set(duplicates)];
  
  if (uniqueDuplicates.length > 0) {
    document.getElementById('duplicateWarning').style.display = 'flex';
    document.getElementById('duplicateSkillsList').innerHTML = 
      uniqueDuplicates.map(skill => `<strong>${skill}</strong>`).join(', ');
    lucide.createIcons();
  } else {
    document.getElementById('duplicateWarning').style.display = 'none';
  }
}


function checkCapitalization() {
  const fields = ['name', 'summary', 'experience', 'education', 'skills', 'projects'];
  suggestions = {};

  fields.forEach(field => {
    const value = document.getElementById(field).value;
    const suggestionBox = document.getElementById(`${field}Suggestion`);
    const suggestionText = document.getElementById(`${field}SuggestionText`);


    if (value && value.length > 3 && value === value.toLowerCase()) {
      
      const titleCase = value
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      if (titleCase !== value) {
        suggestions[field] = titleCase;
        suggestionBox.style.display = 'flex';
        
        
        const preview = titleCase.length > 100 ? titleCase.slice(0, 100) + '...' : titleCase;
        suggestionText.textContent = preview;
      } else {
        suggestionBox.style.display = 'none';
      }
    } else {
      suggestionBox.style.display = 'none';
    }
  });
}


function applySuggestion(field) {
  if (suggestions[field]) {
    document.getElementById(field).value = suggestions[field];
    updateData();
  }
}


function updateData() {
  
  updateLastEdited();
  

  const analytics = calculateAnalytics();
  
  
  document.getElementById('wordCount').textContent = analytics.wordCount;
  document.getElementById('charCount').textContent = analytics.charCount;
  document.getElementById('letterCount').textContent = analytics.letterCount;
  document.getElementById('paragraphCount').textContent = analytics.paragraphCount;
  document.getElementById('readingTime').textContent = `${analytics.readingTime} min`;

  
  const lengthWarning = document.getElementById('lengthWarning');
  const lengthGood = document.getElementById('lengthGood');

  if (analytics.wordCount > 700) {

    lengthWarning.style.display = 'block';
    lengthGood.style.display = 'none';
    document.getElementById('warningWordCount').textContent = `${analytics.wordCount} words`;
  } else if (analytics.wordCount >= 300 && analytics.wordCount <= 700) {

    lengthWarning.style.display = 'none';
    lengthGood.style.display = 'block';
    document.getElementById('goodWordCount').textContent = `${analytics.wordCount} words`;
  } else {
    
    lengthWarning.style.display = 'none';
    lengthGood.style.display = 'none';
  }

  
  checkDuplicateSkills();
  
  
  checkCapitalization();

  lucide.createIcons();
}

function formatTimeDifference(date) {
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return date.toLocaleDateString();
}

window.handleLogin = handleLogin;
window.logout = logout;
window.updateData = updateData;
window.applySuggestion = applySuggestion;









function downloadResume(){

const { jsPDF } = window.jspdf;

let pdf = new jsPDF();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;

pdf.text("Resume",20,20);
pdf.text("Name: " + name,20,40);
pdf.text("Email: " + email,20,50);
pdf.text("Phone: " + phone,20,60);

pdf.save("resume.pdf");

}