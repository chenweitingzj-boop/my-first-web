const sections = Array.from(document.querySelectorAll('.page-section'));
const navButtons = Array.from(document.querySelectorAll('.nav-button'));
const homeButtons = Array.from(document.querySelectorAll('.home-button'));
const patientTableBody = document.getElementById('patient-table-body');
const patientDetailContent = document.getElementById('patient-detail-content');
const bedInput = document.getElementById('bed-input');
const nameInput = document.getElementById('name-input');
const departmentInput = document.getElementById('department-input');
const shiftInput = document.getElementById('shift-input');
const handoverDoctorInput = document.getElementById('handover-doctor-input');
const takeoverDoctorInput = document.getElementById('takeover-doctor-input');
const conditionInput = document.getElementById('condition-input');
const diagnosisInput = document.getElementById('diagnosis-input');
const vitalsInput = document.getElementById('vitals-input');
const issuesInput = document.getElementById('issues-input');
const actionsInput = document.getElementById('actions-input');
const todoInput = document.getElementById('todo-input');
const riskInput = document.getElementById('risk-input');
const addPatientButton = document.getElementById('add-patient-button');
const patientFormCard = document.getElementById('patient-form-card');
const patientFormTitle = document.getElementById('patient-form-title');
const patientBedInput = document.getElementById('patient-bed-input');
const patientNameInput = document.getElementById('patient-name-input');
const patientAgeInput = document.getElementById('patient-age-input');
const patientGenderInput = document.getElementById('patient-gender-input');
const patientDepartmentInput = document.getElementById('patient-department-input');
const patientDiagnosisInput = document.getElementById('patient-diagnosis-input');
const patientConditionInput = document.getElementById('patient-condition-input');
const patientStatusInput = document.getElementById('patient-status-input');
const patientSaveButton = document.getElementById('patient-save-button');
const patientCancelButton = document.getElementById('patient-cancel-button');
const loadSampleButton = document.getElementById('load-sample-button');
const qualityCheckButton = document.getElementById('quality-check-button');
const qualityCheckCard = document.getElementById('quality-check-card');
const qualityScoreValue = document.getElementById('quality-score-value');
const qualityStatusValue = document.getElementById('quality-status-value');
const qualityMissingList = document.getElementById('quality-missing-list');
const generateSummaryButton = document.getElementById('generate-summary-button');
const summaryList = document.getElementById('summary-list');
const summaryDetailContent = document.getElementById('summary-detail-content');
const handoverPreviewContent = document.getElementById('handover-preview-content');
const simulateVoiceButton = document.getElementById('simulate-voice-button');
const voiceStartButton = document.getElementById('voice-start-button');
const voiceStopButton = document.getElementById('voice-stop-button');
const audioUploadInput = document.getElementById('audio-upload-input');
const simulateSpeechButton = document.getElementById('simulate-speech-button');
const speechRawOutput = document.getElementById('speech-raw-output');
const speechStructuredOutput = document.getElementById('speech-structured-output');
const audioFileInfo = document.getElementById('audio-file-info');
const polishRecordButton = document.getElementById('polish-record-button');
const polishedOutput = document.getElementById('polished-output');
const clearHistoryButton = document.getElementById('clear-history-button');
const copyRecordButton = document.getElementById('copy-record-button');
const exportRecordButton = document.getElementById('export-record-button');
const editRecordButton = document.getElementById('edit-record-button');
const deleteRecordButton = document.getElementById('delete-record-button');
const detailActions = document.getElementById('detail-actions');
const filterBedInput = document.getElementById('filter-bed-input');
const filterNameInput = document.getElementById('filter-name-input');
const filterConditionInput = document.getElementById('filter-condition-input');

const patients = loadPatients();

function loadPatients() {
  const stored = localStorage.getItem('yijiaoban_patients');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.warn('读取患者列表失败，已重置', e);
    }
  }
  return [
    { id: 1, bed: '11', name: 'A-组患者', age: 63, gender: '男', department: '急诊 ICU', diagnosis: '肺部感染', condition: '较重', status: '需吸氧，观察呼吸' },
    { id: 2, bed: '12', name: 'B-组患者', age: 58, gender: '女', department: '急诊 ICU', diagnosis: '急性心肌梗死', condition: '较重', status: '监测心电图，调整药物' }
  ];
}

function savePatients() {
  localStorage.setItem('yijiaoban_patients', JSON.stringify(patients));
}

const summaries = loadSummaries();

function loadSummaries() {
  const stored = localStorage.getItem('yijiaoban_summaries');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.warn('读取历史记录失败，已重置', e);
    }
  }
  return [
    { id: 1, title: '模拟记录 1', bed: '11', name: 'A-组患者', diagnosis: '肺部感染', condition: '较重', shift: '2026-06-26 08:00', handoverDoctor: '王医生', takeoverDoctor: '李医生', department: '急诊 ICU', summaryText: '床号 11，患者 A-组患者，现诊断为肺部感染。需继续吸氧，关注呼吸状况和痰液情况。', details: { diagnosis: '肺部感染', vitals: 'BP 128/82, HR 96, SpO2 94%', issues: '呼吸困难，咳痰', actions: '给予抗感染、吸氧治疗', todo: '继续监测血氧，评估呼吸情况', risk: '可能出现呼吸衰竭需随时准备气管插管', handoverDoctor: '王医生', takeoverDoctor: '李医生', shift: '2026-06-26 08:00', department: '急诊 ICU', condition: '较重' } },
    { id: 2, title: '模拟记录 2', bed: '12', name: 'B-组患者', diagnosis: '急性心肌梗死', condition: '较重', shift: '2026-06-26 09:30', handoverDoctor: '陈医生', takeoverDoctor: '赵医生', department: '急诊 ICU', summaryText: '床号 12，患者 B-组患者，诊断为急性心肌梗死。按医嘱继续监测心电图，注意药物反应。', details: { diagnosis: '急性心肌梗死', vitals: 'BP 110/70, HR 88, SpO2 98%', issues: '心绞痛、胸闷', actions: '静脉给药、监测心电图', todo: '观察心率变化，准备再评估', risk: '有猝死风险，注意药物不良反应', handoverDoctor: '陈医生', takeoverDoctor: '赵医生', shift: '2026-06-26 09:30', department: '急诊 ICU', condition: '较重' } }
  ];
}

function saveSummaries() {
  localStorage.setItem('yijiaoban_summaries', JSON.stringify(summaries));
}

function safeBind(element, eventName, handler) {
  if (element && typeof element.addEventListener === 'function') {
    element.addEventListener(eventName, handler);
  }
}

function switchSection(sectionId) {
  sections.forEach(section => section.classList.toggle('hidden', section.id !== sectionId));
  navButtons.forEach(button => button.classList.toggle('active', button.dataset.section === sectionId));
}

function loadPatientList() {
  patientTableBody.innerHTML = '';
  patients.forEach(patient => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${patient.bed}</td>
      <td>${patient.name}</td>
      <td>${patient.age}</td>
      <td>${patient.gender}</td>
      <td>${patient.department}</td>
      <td>${patient.diagnosis}</td>
      <td>${patient.condition}</td>
      <td>
        <button class="secondary-button small-button" data-action="enter" data-id="${patient.id}">进入交班</button>
        <button class="secondary-button small-button" data-action="edit" data-id="${patient.id}">编辑</button>
        <button class="secondary-button small-button" data-action="delete" data-id="${patient.id}">删除</button>
      </td>
    `;
    row.addEventListener('click', event => {
      if (event.target.tagName.toLowerCase() === 'button') return;
      showPatientDetail(patient.id);
    });
    row.querySelectorAll('button').forEach(button => {
      button.addEventListener('click', event => {
        event.stopPropagation();
        const action = button.dataset.action;
        const id = Number(button.dataset.id);
        if (action === 'enter') {
          enterHandover(patient.id);
        } else if (action === 'edit') {
          openPatientForm(patient.id);
        } else if (action === 'delete') {
          deletePatient(patient.id);
        }
      });
    });
    patientTableBody.appendChild(row);
  });
}

function showPatientDetail(patientId) {
  const patient = patients.find(item => item.id === patientId);
  if (!patient) {
    patientDetailContent.innerHTML = '<p>未找到患者信息。</p>';
    return;
  }
  patientDetailContent.innerHTML = `
    <p><strong>床号：</strong>${patient.bed}</p>
    <p><strong>姓名/代号：</strong>${patient.name}</p>
    <p><strong>年龄：</strong>${patient.age}岁</p>
    <p><strong>性别：</strong>${patient.gender}</p>
    <p><strong>科室：</strong>${patient.department}</p>
    <p><strong>主要诊断：</strong>${patient.diagnosis}</p>
    <p><strong>病情等级：</strong>${patient.condition}</p>
    <p><strong>当前状态：</strong>${patient.status}</p>
  `;
}

function loadSamplePatient() {
  const patient = patients[0];
  bedInput.value = patient.bed;
  nameInput.value = patient.name;
  departmentInput.value = patient.department;
  shiftInput.value = '2026-06-26 08:00';
  handoverDoctorInput.value = '王医生';
  takeoverDoctorInput.value = '李医生';
  conditionInput.value = patient.condition || '较重';
  diagnosisInput.value = patient.diagnosis;
  vitalsInput.value = 'BP 128/82, HR 96, SpO2 94%';
  issuesInput.value = '呼吸困难，咳痰';
  actionsInput.value = '给予抗感染、吸氧治疗';
  todoInput.value = '继续监测血氧，评估呼吸情况';
  riskInput.value = '可能出现呼吸衰竭需随时准备气管插管';
}

function simulateVoiceInput() {
  // 模拟医生口述，拆分并填充表单字段
  const sample = {
    bed: '11',
    name: 'A-组患者',
    department: '急诊 ICU',
    shift: new Date().toISOString().slice(0,16).replace('T',' '),
    handoverDoctor: '王医生',
    takeoverDoctor: '李医生',
    condition: '抢救中',
    diagnosis: '重症肺炎并脓毒症休克',
    vitals: 'BP 85/50，HR 120，SpO2 88%（需升压维持）',
    issues: '氧合不稳定，血压偏低，血乳酸升高',
    actions: '给予去甲肾上腺素维持血压，吸氧/机械通气，补液、抗感染',
    todo: '复查动脉血气、乳酸和尿量，评估升压药效果',
    risk: '循环呼吸不稳定，可能需要进一步气管插管或循环支持'
  };
  bedInput.value = sample.bed;
  nameInput.value = sample.name;
  departmentInput.value = sample.department;
  shiftInput.value = sample.shift;
  handoverDoctorInput.value = sample.handoverDoctor;
  takeoverDoctorInput.value = sample.takeoverDoctor;
  conditionInput.value = sample.condition;
  diagnosisInput.value = sample.diagnosis;
  vitalsInput.value = sample.vitals;
  issuesInput.value = sample.issues;
  actionsInput.value = sample.actions;
  todoInput.value = sample.todo;
  riskInput.value = sample.risk;
  // 小提示：自动填充完成
  alert('已模拟语音输入并填充表单字段。');
}

function renderPatientForm(editId) {
  patientFormCard.classList.remove('hidden');
  if (editId != null) {
    const patient = patients.find(item => item.id === editId);
    if (!patient) return;
    patientFormTitle.textContent = '编辑患者';
    patientBedInput.value = patient.bed;
    patientNameInput.value = patient.name;
    patientAgeInput.value = patient.age;
    patientGenderInput.value = patient.gender;
    patientDepartmentInput.value = patient.department;
    patientDiagnosisInput.value = patient.diagnosis;
    patientConditionInput.value = patient.condition;
    patientStatusInput.value = patient.status;
    patientSaveButton.dataset.editId = patient.id;
  } else {
    patientFormTitle.textContent = '新增患者';
    patientBedInput.value = '';
    patientNameInput.value = '';
    patientAgeInput.value = '';
    patientGenderInput.value = '男';
    patientDepartmentInput.value = '';
    patientDiagnosisInput.value = '';
    patientConditionInput.value = '一般';
    patientStatusInput.value = '';
    delete patientSaveButton.dataset.editId;
  }
}

function closePatientForm() {
  patientFormCard.classList.add('hidden');
}

function savePatient() {
  const bed = patientBedInput.value.trim();
  const name = patientNameInput.value.trim();
  const age = Number(patientAgeInput.value.trim()) || 0;
  const gender = patientGenderInput.value;
  const department = patientDepartmentInput.value.trim();
  const diagnosis = patientDiagnosisInput.value.trim();
  const condition = patientConditionInput.value;
  const status = patientStatusInput.value.trim();

  if (!bed || !name) {
    alert('请填写床号和姓名/代号。');
    return;
  }

  const editId = patientSaveButton.dataset.editId;
  if (editId) {
    const patient = patients.find(item => item.id === Number(editId));
    if (patient) {
      Object.assign(patient, { bed, name, age, gender, department, diagnosis, condition, status });
    }
  } else {
    const nextId = patients.length ? Math.max(...patients.map(item => item.id)) + 1 : 1;
    patients.unshift({ id: nextId, bed, name, age, gender, department, diagnosis, condition, status });
  }
  savePatients();
  loadPatientList();
  closePatientForm();
}

function deletePatient(patientId) {
  const confirmed = confirm('确定要删除该患者吗？');
  if (!confirmed) return;
  const index = patients.findIndex(item => item.id === patientId);
  if (index >= 0) {
    patients.splice(index, 1);
    savePatients();
    loadPatientList();
    patientDetailContent.innerHTML = '<p>请点击上方患者行查看详细信息。</p>';
  }
}

function openPatientForm(patientId) {
  renderPatientForm(patientId);
}

function enterHandover(patientId) {
  const patient = patients.find(item => item.id === patientId);
  if (!patient) return;
  bedInput.value = patient.bed;
  nameInput.value = patient.name;
  departmentInput.value = patient.department;
  conditionInput.value = patient.condition;
  diagnosisInput.value = patient.diagnosis;
  shiftInput.value = new Date().toISOString().slice(0,16).replace('T',' ');
  switchSection('handover');
}

function generateSummary() {
  const bed = bedInput.value.trim();
  const name = nameInput.value.trim();
  const department = departmentInput.value.trim();
  const shift = shiftInput.value.trim();
  const handoverDoctor = handoverDoctorInput.value.trim();
  const takeoverDoctor = takeoverDoctorInput.value.trim();
  const condition = conditionInput.value;
  const diagnosis = diagnosisInput.value.trim();
  const vitals = vitalsInput.value.trim();
  const issues = issuesInput.value.trim();
  const actions = actionsInput.value.trim();
  const todo = todoInput.value.trim();
  const risk = riskInput.value.trim();

  if (!bed || !name) {
    alert('请填写床号和姓名。');
    return;
  }

  const quality = checkHandoverQuality();
  renderQualityResult(quality);
  if (quality.riskLevel === '高风险缺项') {
    const confirmed = confirm('当前交班存在高风险缺项，是否仍继续生成？');
    if (!confirmed) {
      return;
    }
  }

  const summaryText = `床号 ${bed}，姓名 ${name}。科室：${department || '未填写'}。病情等级：${condition || '未填写'}。` +
    `主要诊断：${diagnosis || '待补充'}；` +
    `当前生命体征：${vitals || '无'}；` +
    `当前主要问题：${issues || '无'}；` +
    `已处理措施：${actions || '无'}；` +
    `待办事项：${todo || '无'}；` +
    `风险提示：${risk || '无'}；` +
    `交班医生：${handoverDoctor || '未填写'}；接班医生：${takeoverDoctor || '未填写'}；交班时间：${shift || '未填写'}。`;

  const nextId = summaries.length ? Math.max(...summaries.map(item => item.id)) + 1 : 1;
  const newRecord = {
    id: nextId,
    title: `交班记录 ${nextId}`,
    bed,
    name,
    diagnosis,
    condition,
    shift,
    handoverDoctor,
    takeoverDoctor,
    department,
    summaryText,
    completionScore: quality.score,
    riskLevel: quality.riskLevel,
    missingItems: quality.missingItems,
    details: {
      diagnosis,
      vitals,
      issues,
      actions,
      todo,
      risk,
      handoverDoctor,
      takeoverDoctor,
      shift,
      department,
      condition
    }
  };

  summaries.unshift(newRecord);
  saveSummaries();
  renderSummaryList();
  renderPreview(newRecord);
  // 显示历史和详情
  switchSection('summary');
  showSummaryDetail(newRecord.id);
}

function polishCurrentRecord() {
  // 以当前预览为基础，生成更规范的医学化语句
  // 优先使用最新一条记录（summaries[0]）
  const record = summaries[0];
  if (!record) {
    alert('暂无交班记录可润色，请先生成交班总结。');
    return;
  }
  const d = record.details || {};
  const lines = [];
  lines.push(`交班时间：${d.shift || record.shift || '未填写'}。`);
  lines.push(`床号/姓名：${record.bed} / ${record.name}；科室：${record.department}；病情等级：${record.condition}。`);
  lines.push(`主要诊断：${d.diagnosis || record.diagnosis || '待补充'}。`);
  if (d.vitals) lines.push(`生命体征：${d.vitals}。`);
  if (d.issues) lines.push(`目前问题：${d.issues}。`);
  if (d.actions) lines.push(`已处理：${d.actions}。`);
  if (d.todo) lines.push(`待办：${d.todo}。`);
  if (d.risk) lines.push(`风险提示：${d.risk}。`);
  lines.push(`交班/接班：${d.handoverDoctor || record.handoverDoctor} / ${d.takeoverDoctor || record.takeoverDoctor}。`);

  const polished = lines.join('\n');
  // 保存润色结果到记录
  record.polished = polished;
  saveSummaries();
  // 更新历史中显示（历史显示未受影响，详情显示润色内容）
  polishedOutput.innerHTML = `<pre style="white-space:pre-wrap">${polished}</pre>`;
  // 显示润色区
  document.querySelector('.polished-card').classList.remove('hidden');
  // 更新当前详情显示润色内容
  showSummaryDetail(record.id);
}

function clearHistory() {
  const confirmed = confirm('确定要清空所有历史交班记录吗？');
  if (!confirmed) return;
  summaries.length = 0;
  saveSummaries();
  renderSummaryList();
  summaryDetailContent.innerHTML = '<p>请选择左侧记录以查看详细交班内容。</p>';
  detailActions.classList.add('hidden');
}

function checkHandoverQuality() {
  const needed = [];
  const bed = bedInput.value.trim();
  const name = nameInput.value.trim();
  const diagnosis = diagnosisInput.value.trim();
  const vitals = vitalsInput.value.trim();
  const issues = issuesInput.value.trim();
  const actions = actionsInput.value.trim();
  const todo = todoInput.value.trim();
  const risk = riskInput.value.trim();
  const handoverDoctor = handoverDoctorInput.value.trim();
  const takeoverDoctor = takeoverDoctorInput.value.trim();
  const condition = conditionInput.value;

  if (!bed) needed.push('未填写床号');
  if (!name) needed.push('未填写姓名/代号');
  if (!diagnosis) needed.push('未填写主要诊断');
  if (!vitals) needed.push('未填写生命体征');
  if (!issues) needed.push('未填写当前问题');
  if (!actions) needed.push('未填写已处理措施');
  if (!todo) needed.push('未填写待办事项');
  if (!risk) needed.push('未填写风险提示');
  if (!handoverDoctor) needed.push('未填写交班医生');
  if (!takeoverDoctor) needed.push('未填写接班医生');

  const severeItems = [];
  if (condition === '危重' || condition === '抢救中') {
    if (!risk) severeItems.push(`危重/抢救中患者未填写风险提示`);
    if (!todo) severeItems.push(`危重/抢救中患者未填写待办事项`);
    if (!vitals) severeItems.push(`危重/抢救中患者未填写生命体征`);
    if (!actions) severeItems.push(`危重/抢救中患者未填写当前处理措施`);
  }

  const uniqueMissing = Array.from(new Set(needed));
  const missingItems = [...uniqueMissing, ...severeItems.filter(item => !uniqueMissing.includes(item))];
  let score = 100;
  score -= uniqueMissing.length * 10;
  score -= severeItems.length * 5;
  if (score < 0) score = 0;

  const riskLevel = missingItems.length === 0 ? '完整' : severeItems.length ? '高风险缺项' : '需要完善';

  return {
    score,
    riskLevel,
    missingItems: missingItems.length ? missingItems : ['无缺失']
  };
}

function renderQualityResult(result) {
  qualityCheckCard.classList.remove('hidden');
  qualityScoreValue.textContent = result.score;
  qualityStatusValue.textContent = result.riskLevel;
  qualityStatusValue.className = 'quality-status';
  if (result.riskLevel === '完整') {
    qualityStatusValue.classList.add('complete');
  } else if (result.riskLevel === '需要完善') {
    qualityStatusValue.classList.add('warn');
  } else {
    qualityStatusValue.classList.add('high-risk');
  }
  qualityMissingList.innerHTML = '';
  result.missingItems.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    qualityMissingList.appendChild(li);
  });
}

function getRecordById(id) {
  return summaries.find(item => item.id === Number(id));
}

function copyCurrentRecord(event) {
  const record = getRecordById(event.target.dataset.recordId);
  if (!record) return;
  const text = record.polished || record.summaryText;
  navigator.clipboard.writeText(text).then(() => {
    alert('已复制到剪贴板');
  }).catch(() => {
    alert('复制失败，请手动复制。');
  });
}

function exportCurrentRecord(event) {
  const record = getRecordById(event.target.dataset.recordId);
  if (!record) return;
  const text = record.polished || record.summaryText;
  const filename = `handover_${record.bed}_${record.name}_${(record.shift || '').replace(/[:\s]/g, '-')}.txt`;
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function simulateSpeechRecognition() {
  const rawText = '12床，张某，急诊EICU，重症肺炎合并脓毒症休克，目前去甲肾上腺素维持血压，血压九十二五十六，氧饱和度九十四，今晚注意复查血气乳酸，警惕休克加重和呼吸衰竭。';
  const structured = {
    bed: '12',
    name: '张某',
    department: '急诊EICU',
    diagnosis: '重症肺炎合并脓毒症休克',
    vitals: 'BP 92/56, SpO2 94%',
    issues: '血压低，休克风险，氧合不稳定',
    actions: '去甲肾上腺素维持血压，继续支持治疗',
    todo: '今晚注意复查血气乳酸',
    risk: '警惕休克加重和呼吸衰竭',
    condition: '危重'
  };
  speechRawOutput.textContent = rawText;
  speechStructuredOutput.innerHTML = `
    <p><strong>床号：</strong>${structured.bed}</p>
    <p><strong>姓名/代号：</strong>${structured.name}</p>
    <p><strong>科室：</strong>${structured.department}</p>
    <p><strong>主要诊断：</strong>${structured.diagnosis}</p>
    <p><strong>生命体征：</strong>${structured.vitals}</p>
    <p><strong>当前问题：</strong>${structured.issues}</p>
    <p><strong>已处理措施：</strong>${structured.actions}</p>
    <p><strong>待办事项：</strong>${structured.todo}</p>
    <p><strong>风险提示：</strong>${structured.risk}</p>
    <p><strong>病情等级：</strong>${structured.condition}</p>
  `;
  bedInput.value = structured.bed;
  nameInput.value = structured.name;
  departmentInput.value = structured.department;
  diagnosisInput.value = structured.diagnosis;
  vitalsInput.value = structured.vitals;
  issuesInput.value = structured.issues;
  actionsInput.value = structured.actions;
  todoInput.value = structured.todo;
  riskInput.value = structured.risk;
  conditionInput.value = structured.condition;
}

function renderPreview(record) {
  handoverPreviewContent.innerHTML = `
    <p><strong>床号：</strong>${record.bed}，<strong>姓名：</strong>${record.name}，<strong>科室：</strong>${record.department}，<strong>病情等级：</strong>${record.condition}</p>
    <p><strong>主要诊断：</strong>${record.details.diagnosis || '待补充'}</p>
    <p><strong>当前生命体征：</strong>${record.details.vitals || '无'}</p>
    <p><strong>当前主要问题：</strong>${record.details.issues || '无'}</p>
    <p><strong>已处理措施：</strong>${record.details.actions || '无'}</p>
    <p><strong>待办事项：</strong>${record.details.todo || '无'}</p>
    <p><strong>风险提示：</strong>${record.details.risk || '无'}</p>
    <p><strong>交班医生：</strong>${record.details.handoverDoctor || '未填写'}，<strong>接班医生：</strong>${record.details.takeoverDoctor || '未填写'}</p>
    <p><strong>交班时间：</strong>${record.details.shift || '未填写'}</p>
  `;
}

function renderSummaryList() {
  const bedFilter = filterBedInput.value.trim().toLowerCase();
  const nameFilter = filterNameInput.value.trim().toLowerCase();
  const conditionFilter = filterConditionInput.value;
  summaryList.innerHTML = '';
  summaries.filter(record => {
    const bedMatch = !bedFilter || (record.bed || '').toLowerCase().includes(bedFilter);
    const nameMatch = !nameFilter || (record.name || '').toLowerCase().includes(nameFilter);
    const conditionMatch = !conditionFilter || (record.condition || '') === conditionFilter;
    return bedMatch && nameMatch && conditionMatch;
  }).forEach(record => {
    const card = document.createElement('div');
    card.className = 'summary-card';
    card.innerHTML = `
      <div class="summary-item">
        <div><strong>${record.shift || '时间未填'}</strong></div>
        <div>${record.bed || ''}</div>
        <div>${record.name || ''}</div>
        <div>${record.diagnosis || ''}</div>
        <div>${record.condition || ''}</div>
      </div>
      <div class="summary-meta">
        <span>完整度：${record.completionScore != null ? record.completionScore : '-'}%</span>
        <span>风险等级：${record.riskLevel || '未知'}</span>
      </div>
    `;
    card.addEventListener('click', () => showSummaryDetail(record.id));
    summaryList.appendChild(card);
  });
}

function showSummaryDetail(recordId) {
  const record = summaries.find(item => item.id === recordId);
  if (!record) {
    summaryDetailContent.innerHTML = '<p>未找到记录。</p>';
    detailActions.classList.add('hidden');
    return;
  }
  detailActions.classList.remove('hidden');
  const qualityLine = `<p><strong>完整度评分：</strong>${record.completionScore != null ? record.completionScore : '-'} / 100</p>` +
    `<p><strong>风险等级：</strong>${record.riskLevel || '未知'}</p>`;
  // 如果存在润色版本，优先显示润色后的记录
  if (record.polished) {
    summaryDetailContent.innerHTML = `${qualityLine}<pre style="white-space:pre-wrap">${record.polished}</pre>`;
  } else {
    summaryDetailContent.innerHTML = `${qualityLine}` +
      `
      <p><strong>时间：</strong>${record.shift || '未填写'}</p>
      <p><strong>床号：</strong>${record.bed || ''}，<strong>姓名：</strong>${record.name || ''}，<strong>科室：</strong>${record.department || ''}，<strong>病情等级：</strong>${record.condition || ''}</p>
      <p><strong>主要诊断：</strong>${record.details?.diagnosis || record.diagnosis || ''}</p>
      <p><strong>当前生命体征：</strong>${record.details?.vitals || ''}</p>
      <p><strong>当前主要问题：</strong>${record.details?.issues || ''}</p>
      <p><strong>已处理措施：</strong>${record.details?.actions || ''}</p>
      <p><strong>待办事项：</strong>${record.details?.todo || ''}</p>
      <p><strong>风险提示：</strong>${record.details?.risk || ''}</p>
      <p><strong>交班医生：</strong>${record.details?.handoverDoctor || ''}，<strong>接班医生：</strong>${record.details?.takeoverDoctor || ''}</p>
    `;
  }
  copyRecordButton.dataset.recordId = record.id;
  exportRecordButton.dataset.recordId = record.id;
  editRecordButton.dataset.recordId = record.id;
  deleteRecordButton.dataset.recordId = record.id;
}

function editRecord(recordId) {
  const record = getRecordById(recordId);
  if (!record) return;
  const content = record.polished || record.summaryText;
  const edited = prompt('编辑完整交班记录内容：', content);
  if (edited == null) return;
  record.polished = edited;
  saveSummaries();
  showSummaryDetail(record.id);
}

function deleteRecord(recordId) {
  const confirmed = confirm('确定要删除该条交班记录吗？');
  if (!confirmed) return;
  const index = summaries.findIndex(item => item.id === Number(recordId));
  if (index >= 0) {
    summaries.splice(index, 1);
    saveSummaries();
    renderSummaryList();
    summaryDetailContent.innerHTML = '<p>请选择左侧记录以查看详细交班内容。</p>';
    detailActions.classList.add('hidden');
  }
}

navButtons.forEach(button => safeBind(button, 'click', () => switchSection(button.dataset.section)));
homeButtons.forEach(button => safeBind(button, 'click', () => switchSection(button.dataset.section)));
safeBind(addPatientButton, 'click', () => renderPatientForm());
safeBind(patientSaveButton, 'click', savePatient);
safeBind(patientCancelButton, 'click', closePatientForm);
safeBind(loadSampleButton, 'click', loadSamplePatient);
safeBind(qualityCheckButton, 'click', () => renderQualityResult(checkHandoverQuality()));
safeBind(generateSummaryButton, 'click', generateSummary);
safeBind(simulateVoiceButton, 'click', simulateVoiceInput);
safeBind(voiceStartButton, 'click', () => alert('当前为原型阶段，尚未接入真实麦克风录音功能。后续将通过浏览器 MediaRecorder 或移动端原生录音能力采集音频。'));
safeBind(voiceStopButton, 'click', () => alert('当前为原型阶段，尚未接入真实麦克风录音功能。后续将通过浏览器 MediaRecorder 或移动端原生录音能力采集音频。'));
safeBind(audioUploadInput, 'change', event => {
  const file = event.target.files && event.target.files[0];
  audioFileInfo.textContent = file ? `已选择音频文件：${file.name}` : '未选择音频文件';
});
safeBind(simulateSpeechButton, 'click', simulateSpeechRecognition);
safeBind(polishRecordButton, 'click', polishCurrentRecord);
safeBind(clearHistoryButton, 'click', clearHistory);
safeBind(copyRecordButton, 'click', copyCurrentRecord);
safeBind(exportRecordButton, 'click', exportCurrentRecord);
safeBind(editRecordButton, 'click', event => editRecord(event.target.dataset.recordId));
safeBind(deleteRecordButton, 'click', event => deleteRecord(event.target.dataset.recordId));
safeBind(filterBedInput, 'input', renderSummaryList);
safeBind(filterNameInput, 'input', renderSummaryList);
safeBind(filterConditionInput, 'change', renderSummaryList);
loadPatientList();
switchSection('home');
renderSummaryList();
if (summaries.length > 0) {
  showSummaryDetail(summaries[0].id);
}
