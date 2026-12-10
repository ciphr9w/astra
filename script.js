const planetFacts={
  mercury:{name:'Меркурий',fact:'Ближе всех к Солнцу · самый маленький'},
  venus:{name:'Венера',fact:'Самая горячая планета'},
  earth:{name:'Земля',fact:'Единственный известный мир с жизнью'},
  mars:{name:'Марс',fact:'Красная планета с двумя спутниками'}
};

const profiles=[...document.querySelectorAll('.planet-profile')];

function activatePlanet(id){
  document.querySelectorAll('.planet-tab').forEach(b=>{
    const on=b.dataset.tab===id;
    b.classList.toggle('active',on);
    b.setAttribute('aria-selected',on?'true':'false');
  });

  profiles.forEach(p=>p.classList.toggle('active',p.dataset.profile===id));
  document.getElementById('selectedName').textContent=planetFacts[id].name;
  document.getElementById('selectedFact').textContent=planetFacts[id].fact;
}

document.querySelectorAll('[data-select]').forEach(b=>{
  b.addEventListener('click',()=>{
    activatePlanet(b.dataset.select);
    document.getElementById('planets').scrollIntoView({
      behavior:'smooth',
      block:'start'
    });
  });

  b.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      b.click();
    }
  });
});

document.querySelectorAll('.planet-tab').forEach(b=>
  b.addEventListener('click',()=>activatePlanet(b.dataset.tab))
);

// Mobile navigation
const menuToggle=document.getElementById('menuToggle');
const mainNav=document.getElementById('mainNav');

menuToggle.addEventListener('click',()=>{
  const open=mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.textContent=open?'×':'☰';
});

mainNav.querySelectorAll('a').forEach(a=>
  a.addEventListener('click',()=>{
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded','false');
    menuToggle.textContent='☰';
  })
);

// Page progress
window.addEventListener('scroll',()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById('scrollProgress').style.width=
    (max>0?window.scrollY/max*100:0)+'%';
},{passive:true});

// Reveal on scroll
const revealObserver=new IntersectionObserver(entries=>
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  }),{threshold:.12}
);

document.querySelectorAll('.reveal').forEach(el=>
  revealObserver.observe(el)
);

// Weight laboratory
const grav={
  mercury:3.7,
  venus:8.87,
  earth:9.81,
  mars:3.71
};

const massInput=document.getElementById('massInput');

function updateWeights(){
  const m=Number(massInput.value);
  document.getElementById('massLabel').textContent=m+' кг';

  Object.entries(grav).forEach(([name,g])=>{
    document.getElementById('weight-'+name).textContent=
      (m*g/9.81).toLocaleString('ru-RU',{
        maximumFractionDigits:1
      })+' кгс';
  });
}

massInput.addEventListener('input',updateWeights);
updateWeights();

// Planet layer explainer
const layerText={
  crust:[
    'Кора',
    'Внешняя твёрдая оболочка планеты. Она состоит из горных пород и образует поверхность — с равнинами, горами, вулканами и кратерами.'
  ],
  mantle:[
    'Мантия',
    'Слой между корой и ядром. Он сложен преимущественно силикатными породами; на больших глубинах вещество может очень медленно перемещаться.'
  ],
  core:[
    'Ядро',
    'Центральная, наиболее плотная часть планеты. У планет земной группы оно в значительной степени состоит из железа и других тяжёлых элементов.'
  ]
};

document.querySelectorAll('.layer-button').forEach(btn=>
  btn.addEventListener('click',()=>{
    document.querySelectorAll('.layer-button').forEach(b=>{
      const active=b===btn;
      b.classList.toggle('active',active);
      b.setAttribute('aria-selected',String(active));
    });

    const key=btn.dataset.layer;
    document.getElementById('cutawayPlanet').dataset.active=key;

    document.getElementById('layerDescription').innerHTML=
      '<h3>'+layerText[key][0]+'</h3><p>'+
      layerText[key][1]+'</p>';
  })
);

// Quiz
const questions=[
 {
  q:'Какая планета находится ближе всего к Солнцу?',
  o:['Венера','Меркурий','Марс','Земля'],
  a:1,
  e:'Меркурий — первая планета от Солнца и самая маленькая планета Солнечной системы.'
 },
 {
  q:'Почему Венера горячее Меркурия?',
  o:['Она больше отражает свет','На ней действует мощный парниковый эффект','Она ближе к Солнцу','У неё больше спутников'],
  a:1,
  e:'Плотная атмосфера Венеры, богатая углекислым газом, удерживает тепло. Поэтому поверхность Венеры горячее поверхности Меркурия.'
 },
 {
  q:'Какая планета имеет самую большую среднюю плотность?',
  o:['Земля','Марс','Венера','Меркурий'],
  a:0,
  e:'Земля — самая плотная планета Солнечной системы. Её средняя плотность около 5,51 г/см³.'
 },
 {
  q:'Как называется естественный спутник Земли?',
  o:['Фобос','Деймос','Луна','Титан'],
  a:2,
  e:'У Земли один естественный спутник — Луна.'
 },
 {
  q:'Чем объясняется красноватый цвет Марса?',
  o:['Замёрзшим метаном','Оксидами железа в пыли и грунте','Отражением света Юпитера','Облаками серной кислоты'],
  a:1,
  e:'Минералы, содержащие железо, окислились. Пыль с такими соединениями придаёт поверхности красноватый оттенок.'
 },
 {
  q:'Какая планета вращается вокруг оси в обратном направлении относительно большинства планет?',
  o:['Земля','Марс','Венера','Меркурий'],
  a:2,
  e:'Венера вращается ретроградно: направление её вращения отличается от направления вращения большинства планет.'
 },
 {
  q:'Какие слои обычно выделяют во внутреннем строении планет земной группы?',
  o:['Облака, океан, лёд','Кора, мантия, ядро','Газ, кольца, ядро','Только кора и атмосфера'],
  a:1,
  e:'В упрощённой модели выделяют твёрдую кору, мантию и металлическое ядро. Их размеры и состояние вещества у планет различаются.'
 },
 {
  q:'Как называются два спутника Марса?',
  o:['Ио и Европа','Фобос и Деймос','Титан и Энцелад','Ганимед и Каллисто'],
  a:1,
  e:'У Марса два небольших спутника неправильной формы — Фобос и Деймос.'
 }
];

let qIndex=0;
let score=0;
let answered=false;

const qText=document.getElementById('questionText');
const qOptions=document.getElementById('quizOptions');
const feedback=document.getElementById('quizFeedback');
const nextBtn=document.getElementById('nextQuestion');

function renderQuestion(){
  const q=questions[qIndex];
  answered=false;

  document.getElementById('questionCounter').textContent=
    'ВОПРОС '+String(qIndex+1).padStart(2,'0')+
    ' / '+String(questions.length).padStart(2,'0');

  document.getElementById('scoreLive').textContent='СЧЁТ: '+score;

  document.getElementById('quizProgress').style.width=
    ((qIndex)/questions.length*100)+'%';

  qText.textContent=q.q;
  feedback.textContent='';
  nextBtn.disabled=true;

  nextBtn.textContent=qIndex===questions.length-1
    ?'Показать результат →'
    :'Следующий вопрос →';

  qOptions.innerHTML='';

  q.o.forEach((option,i)=>{
    const b=document.createElement('button');
    b.className='quiz-option';
    b.type='button';
    b.textContent=String.fromCharCode(65+i)+'. '+option;
    b.addEventListener('click',()=>chooseAnswer(i));
    qOptions.appendChild(b);
  });
}

function chooseAnswer(index){
  if(answered)return;

  answered=true;
  const q=questions[qIndex];
  const buttons=[...qOptions.children];

  buttons.forEach((b,i)=>{
    b.disabled=true;

    if(i===q.a)b.classList.add('correct');
    if(i===index&&i!==q.a)b.classList.add('wrong');
  });

  if(index===q.a){
    score++;
    feedback.textContent='Верно! '+q.e;
  }else{
    feedback.textContent=
      'Не совсем. Правильный ответ: '+q.o[q.a]+'. '+q.e;
  }

  document.getElementById('scoreLive').textContent='СЧЁТ: '+score;
  nextBtn.disabled=false;
}

nextBtn.addEventListener('click',()=>{
  if(!answered)return;

  if(qIndex<questions.length-1){
    qIndex++;
    renderQuestion();
  }else{
    document.getElementById('quizCard').hidden=true;

    const result=document.getElementById('quizResult');
    result.hidden=false;

    document.getElementById('quizProgress').style.width='100%';
    document.getElementById('resultScore').textContent=
      score+'/'+questions.length;

    let title,text;

    if(score===8){
      title='Идеально!';
      text='Ты отлично разобрался(лась) в особенностях всех четырёх планет.';
    }else if(score>=6){
      title='Очень хороший результат!';
      text='Основные факты ты знаешь. Можно ещё раз просмотреть те планеты, где были ошибки.';
    }else if(score>=4){
      title='Хорошая база!';
      text='Вернись к карточкам планет и повтори самые интересные особенности.';
    }else{
      title='Время для нового путешествия';
      text='Пройди атлас ещё раз — после повторения вопросы станут намного проще.';
    }

    document.getElementById('resultTitle').textContent=title;
    document.getElementById('resultText').textContent=text;
  }
});

document.getElementById('restartQuiz').addEventListener('click',()=>{
  qIndex=0;
  score=0;

  document.getElementById('quizCard').hidden=false;
  document.getElementById('quizResult').hidden=true;

  renderQuestion();
});

// Initial state
document.getElementById('quizCard').hidden=false;
document.getElementById('quizResult').hidden=true;

renderQuestion();
