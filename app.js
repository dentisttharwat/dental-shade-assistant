// Data
const vitaClassical = {
  A_shades: {
    description: 'Reddish-brownish',
    shades: ['A1', 'A2', 'A3', 'A3.5', 'A4'],
    colors: {
      'A1': '#F5F0E8',
      'A2': '#F0E8DC',
      'A3': '#E8DCC8',
      'A3.5': '#E0D0B8',
      'A4': '#D8C4A8'
    }
  },
  B_shades: {
    description: 'Reddish-yellowish',
    shades: ['B1', 'B2', 'B3', 'B4'],
    colors: {
      'B1': '#F5F0DC',
      'B2': '#F0E8C8',
      'B3': '#E8DCB0',
      'B4': '#E0D098'
    }
  },
  C_shades: {
    description: 'Greyish',
    shades: ['C1', 'C2', 'C3', 'C4'],
    colors: {
      'C1': '#F0F0E8',
      'C2': '#E8E8DC',
      'C3': '#D8D8C8',
      'C4': '#C8C8B0'
    }
  },
  D_shades: {
    description: 'Reddish-grey',
    shades: ['D2', 'D3', 'D4'],
    colors: {
      'D2': '#E8DCDC',
      'D3': '#DCC8C8',
      'D4': '#D0B8B8'
    }
  }
};

const vita3DMaster = {
  common_shades: ['0M1', '0M2', '0M3', '1M1', '1M2', '2L1.5', '2L2.5', '2M1', '2M2', '2M3', 
                  '2R1.5', '2R2.5', '3L1.5', '3L2.5', '3M1', '3M2', '3M3', '3R1.5', '3R2.5', 
                  '4L1.5', '4L2.5', '4M1', '4M2', '4M3', '4R1.5', '4R2.5', '5M1', '5M2', '5M3']
};

const bestPractices = [
  {
    icon: '⏰',
    title: 'Timing',
    description: 'Take shade at the beginning of appointment before tooth preparation',
    detail: 'Teeth become lighter when dehydrated. Always select shade before any dental procedure.'
  },
  {
    icon: '💡',
    title: 'Lighting',
    description: 'Use natural daylight or color-corrected light (5500K-6500K)',
    detail: 'Standard daylight at midday with slight cloud cover is ideal. Use corrected lighting devices if natural light unavailable.'
  },
  {
    icon: '✨',
    title: 'Preparation',
    description: 'Clean teeth before shade matching',
    detail: 'Remove all debris, stains, and perform prophylaxis if needed for accurate color assessment.'
  },
  {
    icon: '👁️',
    title: 'Patient Position',
    description: 'Position patient at eye level',
    detail: 'Use the most color-sensitive part of your retina for accurate perception.'
  },
  {
    icon: '⚡',
    title: 'Quick Comparison',
    description: 'Make quick comparisons (5-7 seconds) to avoid eye fatigue',
    detail: 'Prolonged viewing causes color fatigue. Reset vision by looking at gray surface between comparisons.'
  },
  {
    icon: '🎨',
    title: 'Background',
    description: 'Remove bright colored lipstick, clothing, and use neutral background',
    detail: 'Surrounding colors affect perception. Use gray drape and neutral operatory walls.'
  },
  {
    icon: '💧',
    title: 'Dehydration',
    description: "Avoid dehydrated teeth - don't blow air on teeth",
    detail: 'Air drying changes tooth translucency and brightness significantly.'
  },
  {
    icon: '✅',
    title: 'Verification',
    description: 'Verify shade under multiple lighting conditions',
    detail: 'Check under clinical light and natural daylight for consistency.'
  },
  {
    icon: '🔄',
    title: 'Eye Reset',
    description: 'Use gray background to reset visual perception',
    detail: 'Look at 18% gray card between shade comparisons to maintain accuracy.'
  },
  {
    icon: '📸',
    title: 'Documentation',
    description: 'Take photographs and detailed notes',
    detail: 'Photos with shade tabs provide accurate communication with laboratory.'
  }
];

const factorsAffecting = [
  {
    factor: 'Lighting Conditions',
    description: 'Type, intensity, and color temperature of light source',
    impact: 'Different light sources can make same shade appear differently'
  },
  {
    factor: 'Eye Fatigue',
    description: 'Prolonged viewing causes color perception errors',
    impact: 'Accuracy decreases after 5-7 seconds of continuous viewing'
  },
  {
    factor: 'Background Colors',
    description: 'Surrounding colors influence shade perception',
    impact: 'Bright colors can create false impressions of tooth color'
  },
  {
    factor: 'Time of Day',
    description: 'Natural light changes throughout the day',
    impact: 'Best results between 10 AM - 2 PM under natural daylight'
  },
  {
    factor: 'Tooth Dehydration',
    description: 'Dry teeth appear lighter and less translucent',
    impact: 'Can lead to selecting incorrect lighter shade'
  },
  {
    factor: 'Observer Experience',
    description: 'Training and clinical experience matter',
    impact: 'Experienced observers have better shade matching accuracy'
  },
  {
    factor: 'Viewing Angle',
    description: 'Angle of observation affects color perception',
    impact: 'View from same angle as final restoration will be seen'
  },
  {
    factor: 'Gender and Age',
    description: 'Physiological differences in color perception',
    impact: 'Some studies show variations in shade matching abilities'
  }
];

const shadeConversions = [
  { classical: 'A1', master_3d: '1M2' },
  { classical: 'A2', master_3d: '2M2' },
  { classical: 'A3', master_3d: '3M2' },
  { classical: 'A3.5', master_3d: '3M3' },
  { classical: 'A4', master_3d: '4M2' },
  { classical: 'B1', master_3d: '1M1' },
  { classical: 'B2', master_3d: '2M1' },
  { classical: 'B3', master_3d: '3M1' },
  { classical: 'B4', master_3d: '4M1' },
  { classical: 'C1', master_3d: '2L1.5' },
  { classical: 'C2', master_3d: '3L1.5' },
  { classical: 'C3', master_3d: '4L1.5' },
  { classical: 'C4', master_3d: '5M2' },
  { classical: 'D2', master_3d: '2R1.5' },
  { classical: 'D3', master_3d: '3R1.5' },
  { classical: 'D4', master_3d: '4R1.5' }
];

// State management (in-memory)
let notes = [];
let selectedShade = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  renderVitaClassical();
  renderVita3DMaster();
  renderBestPractices();
  renderFactors();
  renderConversionTool();
  init3DSelector();
});

// Tab navigation
function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-button');
  const tabContents = document.querySelectorAll('.tab-content');
  
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.dataset.tab;
      
      // Remove active class from all
      tabButtons.forEach(btn => btn.classList.remove('active'));
      tabContents.forEach(content => content.classList.remove('active'));
      
      // Add active class to clicked
      button.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });
}

// Render VITA Classical shades
function renderVitaClassical() {
  const groups = [
    { id: 'a-shades', data: vitaClassical.A_shades },
    { id: 'b-shades', data: vitaClassical.B_shades },
    { id: 'c-shades', data: vitaClassical.C_shades },
    { id: 'd-shades', data: vitaClassical.D_shades }
  ];
  
  groups.forEach(group => {
    const container = document.getElementById(group.id);
    container.innerHTML = group.data.shades.map(shade => `
      <div class="shade-card" onclick="showShadeDetail('${shade}', '${group.data.colors[shade]}', '${group.data.description}')">
        <div class="shade-color" style="background-color: ${group.data.colors[shade]}"></div>
        <div class="shade-code">${shade}</div>
        <div class="shade-desc">Click for details</div>
      </div>
    `).join('');
  });
}

// Show shade detail modal
function showShadeDetail(code, color, description) {
  const modal = document.getElementById('shade-modal');
  const detail = document.getElementById('shade-detail');
  
  const conversion = shadeConversions.find(c => c.classical === code);
  
  detail.innerHTML = `
    <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--space-16);">Shade ${code}</h3>
    <div style="width: 100%; height: 150px; background-color: ${color}; border-radius: var(--radius-base); margin-bottom: var(--space-16); border: 1px solid rgba(0,0,0,0.1);"></div>
    <p style="margin-bottom: var(--space-12); color: var(--color-text-secondary);"><strong>Group:</strong> ${description}</p>
    <p style="margin-bottom: var(--space-12); color: var(--color-text-secondary);"><strong>Color Code:</strong> ${color}</p>
    ${conversion ? `<p style="margin-bottom: var(--space-12); color: var(--color-text-secondary);"><strong>VITA 3D-Master Equivalent:</strong> ${conversion.master_3d}</p>` : ''}
  `;
  
  modal.classList.add('active');
}

function closeShadeModal() {
  document.getElementById('shade-modal').classList.remove('active');
}

// Close modal on outside click
document.getElementById('shade-modal')?.addEventListener('click', (e) => {
  if (e.target.id === 'shade-modal') {
    closeShadeModal();
  }
});

// Render VITA 3D-Master shades
function renderVita3DMaster() {
  const container = document.getElementById('master-shades');
  container.innerHTML = vita3DMaster.common_shades.map(shade => `
    <div class="master-shade-card">${shade}</div>
  `).join('');
}

// Initialize 3D selector
function init3DSelector() {
  const valueSelect = document.getElementById('value-select');
  const chromaSelect = document.getElementById('chroma-select');
  const hueSelect = document.getElementById('hue-select');
  const result = document.getElementById('selected-shade');
  
  const updateResult = () => {
    const value = valueSelect.value;
    const chroma = chromaSelect.value;
    const hue = hueSelect.value;
    
    if (value && chroma && hue) {
      const shadeCode = `${value}${hue}${chroma}`;
      result.innerHTML = `Selected Shade: <strong>${shadeCode}</strong>`;
    } else {
      result.innerHTML = 'Please select all three parameters to see the shade code';
    }
  };
  
  valueSelect.addEventListener('change', updateResult);
  chromaSelect.addEventListener('change', updateResult);
  hueSelect.addEventListener('change', updateResult);
}

// Render best practices
function renderBestPractices() {
  const container = document.getElementById('practices-list');
  container.innerHTML = bestPractices.map((practice, index) => `
    <div class="practice-item" id="practice-${index}">
      <div class="practice-header" onclick="togglePractice(${index})">
        <div class="practice-title">
          <span class="practice-icon">${practice.icon}</span>
          <h4>${practice.title}</h4>
        </div>
        <span class="practice-expand">▼</span>
      </div>
      <div class="practice-content">
        <div class="practice-body">
          <p class="practice-desc">${practice.description}</p>
          <p class="practice-detail">${practice.detail}</p>
        </div>
      </div>
    </div>
  `).join('');
}

function togglePractice(index) {
  const item = document.getElementById(`practice-${index}`);
  item.classList.toggle('expanded');
}

// Render factors
function renderFactors() {
  const container = document.getElementById('factors-grid');
  container.innerHTML = factorsAffecting.map(factor => `
    <div class="factor-card">
      <h4>${factor.factor}</h4>
      <p class="factor-description">${factor.description}</p>
      <p class="factor-impact"><strong>Impact:</strong> ${factor.impact}</p>
    </div>
  `).join('');
}

// Render conversion tool
function renderConversionTool() {
  const select = document.getElementById('classical-shade');
  select.innerHTML = '<option value="">Select shade...</option>' + 
    shadeConversions.map(c => `<option value="${c.classical}">${c.classical}</option>`).join('');
  
  const tbody = document.getElementById('conversion-tbody');
  tbody.innerHTML = shadeConversions.map(c => `
    <tr>
      <td><strong>${c.classical}</strong></td>
      <td><strong>${c.master_3d}</strong></td>
    </tr>
  `).join('');
}

function convertShade() {
  const select = document.getElementById('classical-shade');
  const result = document.getElementById('conversion-result');
  const value = select.value;
  
  if (value) {
    const conversion = shadeConversions.find(c => c.classical === value);
    result.innerHTML = `<strong>VITA Classical ${conversion.classical}</strong> = <strong>VITA 3D-Master ${conversion.master_3d}</strong>`;
  } else {
    result.innerHTML = '';
  }
}

// Notes functionality
function saveNote() {
  const titleInput = document.getElementById('note-title');
  const textInput = document.getElementById('note-text');
  
  const title = titleInput.value.trim();
  const text = textInput.value.trim();
  
  if (!title || !text) {
    alert('Please enter both a title and note text');
    return;
  }
  
  notes.push({
    id: Date.now(),
    title: title,
    text: text,
    date: new Date().toLocaleString()
  });
  
  titleInput.value = '';
  textInput.value = '';
  
  renderNotes();
}

function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  renderNotes();
}

function renderNotes() {
  const container = document.getElementById('notes-display');
  
  if (notes.length === 0) {
    container.innerHTML = '<p class="empty-state">No notes yet. Add your first clinical note above.</p>';
    return;
  }
  
  container.innerHTML = notes.map(note => `
    <div class="note-card">
      <div class="note-card-header">
        <div class="note-title">${note.title}</div>
        <button class="note-delete" onclick="deleteNote(${note.id})">✕</button>
      </div>
      <div class="note-text">${note.text}</div>
      <div style="font-size: var(--font-size-xs); color: var(--color-text-secondary); margin-top: var(--space-8);">${note.date}</div>
    </div>
  `).join('');
}