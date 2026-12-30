const projects = [
  {
    title: 'Turbofan life prediction', groups: ['ai'], stack: ['XGBoost', 'MLflow', 'Python'],
    summary: 'Predicting how many operating cycles a jet engine has left using NASA sensor data.',
    work: 'I used rolling windows to capture how sensor readings changed over time. That let me compare an XGBoost model with an LSTM on the same maintenance problem.',
    outcome: 'On the FD001 subset of NASA C-MAPSS, XGBoost achieved a root mean squared error of 9.64 cycles. I tracked runs in MLflow and built dashboards to inspect the prediction errors.',
    repo: 'predictive-maintenance-rul'
  },
  {
    title: 'Document search on AWS', groups: ['cloud','ai'], stack: ['AWS EC2','FastAPI','FAISS'],
    summary: 'A retrieval-augmented assistant that answers questions about uploaded documents.',
    work: 'I built a Streamlit interface for document uploads and questions. A FastAPI service uses a FAISS index to find passages relevant to each question and supplies them as context for the language model.',
    outcome: 'I packaged the application with Docker, deployed it on Amazon EC2 and configured Nginx as the reverse proxy.',
    repo: 'Conversational-RAG-Assistant'
  },
  {
    title: 'GitLab CI/CD runners', groups: ['cloud'], stack: ['GitLab CI/CD','Linux','Docker'],
    summary: 'Routing build and test jobs to Docker and shell runners on a Linux virtual machine.',
    work: 'A Git push succeeded, but the CI job stayed pending. I configured two GitLab runners on a Linux VM and used tags to route each job to the right executor.',
    outcome: 'I checked Java and Maven access as the GitLab Runner service account. This made it possible to distinguish a runner selection problem from a build environment problem.'
  },
  {
    title: 'Training a transformer', groups: ['ai'], stack: ['PyTorch','Python','BPE'],
    summary: 'Building a small GPT-style language model from tokenization through instruction tuning.',
    work: 'I trained a byte-pair encoding tokenizer on TinyStories and implemented a GPT-style transformer in PyTorch. I added temperature, top-k and top-p sampling to control how the model chooses the next token.',
    outcome: 'After training the base model for text generation, I fine-tuned it on instructions for question answering.',
    repo: 'Fondational_LLM'
  },
  {
    title: 'Real-time yoga feedback', groups: ['ai'], stack: ['OpenCV','TensorFlow','Python'],
    summary: 'Recognizing yoga poses in a live camera feed and comparing them with a reference.',
    work: 'For my final-year project at SRM, I built a classifier that identifies poses from live camera frames. I used OpenCV for video input and TensorFlow for classification.',
    outcome: 'I added a comparison with a reference pose so the user could get feedback while holding the posture.',
    repo: 'Yoga_Pose_Detection'
  },
  {
    title: 'Production data alerts', groups: ['cloud'], stack: ['FastAPI','PostgreSQL','Docker Compose'],
    summary: 'A service for checking current readings, historical measurements and threshold alerts.',
    work: 'I ran a FastAPI application alongside PostgreSQL with Docker Compose. The API handles both the latest measurement and historical readings.',
    outcome: 'I wrote Python tests to check both types of queries and verify that crossing a threshold triggered the expected alert.'
  }
];
const $ = selector => document.querySelector(selector);
const cards = $('.projects');
const dialog = $('dialog');
const tags = project => '<div class="tags">' + project.stack.map(tag => '<span>'+tag+'</span>').join('') + '</div>';
const print = i => '<div aria-hidden="true" class="print" style="--x:'+(i%2 ? 99.5 : .5)+'%;--y:'+([1,50,99][Math.floor(i/2)])+'%"></div>';
projects.forEach((project, i) => {
  const button = document.createElement('button');
  button.className = 'project';
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-label','View details for '+project.title);
  button.innerHTML = print(i)+'<h3>'+project.title+'</h3><p>'+project.summary+'</p>'+tags(project);
  button.onclick = () => {
    const source = project.repo ? '<a href="https://github.com/HemanthReddyChappidi/'+project.repo+'" class="btn dark" target="_blank" rel="noopener"><svg><use href="#gh"/></svg>View on GitHub</a>' : '';
    $('.detail').innerHTML = print(i)+'<div class="text"><h2 id="detail-title">'+project.title+'</h2>'+tags(project)+'<p>'+project.work+'</p><p>'+project.outcome+'</p>'+source+'</div>';
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  cards.append(button);
});
$('.close').onclick = () => dialog.close();
dialog.onclick = e => { if(e.target === dialog) dialog.close() };
for(const button of document.querySelectorAll('.filters button')) {
  button.onclick = () => {
    $('.filters [aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    const filter = button.dataset.filter;
    projects.forEach((item,i) => cards.children[i].hidden = filter !== 'all' && !item.groups.includes(filter));
    $('#result').textContent = cards.querySelectorAll(':not([hidden]).project').length + ' projects shown';
  };
}
const nav = $('nav');
const menu = $('.menu');
function setMenu(open){
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{ if(!menu.contains(e.target)) setMenu(false) });
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){ setMenu(false); menu.focus() }});
document.addEventListener('focusin', e=>{ if(!e.target.closest('header')) setMenu(false) });
const sections = [...document.querySelectorAll('main section')];
function highlight(){
  const current = window.scrollY + innerHeight >= document.documentElement.scrollHeight-3 ? 'contact' : sections.filter(section=>section.getBoundingClientRect().top <= 130).pop()?.id || 'home';
  const link = $('nav [aria-current]');
  if(link?.hash === '#'+current) return;
  link?.removeAttribute('aria-current');
  $('nav a[href="#'+current+'"]')?.setAttribute('aria-current','location');
}
window.addEventListener('scroll',highlight,{passive:true});
highlight();
let feedback;
$('.address button').onclick = async () => {
  const email = $('.address a');
  try {
    await navigator.clipboard.writeText(email.textContent);
    $('#copied').textContent = 'Email address copied';
  }catch{
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    $('#copied').textContent = 'Email selected. Use your device’s Copy command.';
  }
  clearTimeout(feedback);
  feedback = setTimeout(()=>$('#copied').textContent='',3500);
};
