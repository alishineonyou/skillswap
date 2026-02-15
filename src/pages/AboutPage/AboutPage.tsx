import style from './AboutPage.module.css';

export const AboutPage = () => {
  
  return (
    <main className={style.content}>
        <h1 className={style.title}>Проект «SkillSwap» — платформа обмена навыками</h1>
        <p className={style.text}>SkillSwap — одностраничное (SPA) приложение, в котором пользователи публикуют навыки двух типов:</p>
        <ul className={style.ul}>
            <li>«Учу» — навыки, которыми пользователь готов делиться;</li>
            <li>«Учусь» — навыки, которым пользователь хочет научиться.</li>
        </ul>
        
        <h2 className={style.title}>Команда разработчиков</h2>

        <section className={style.cards}>
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://i.pinimg.com/originals/62/bc/dd/62bcdd645783f8948e3f0c0d4958e8a0.jpg)' }}
                 aria-label="Аватар Алишера"
                 role="img"
               />
               <h3 className={style.name}>Алишер</h3>
             </div>
             <p className={style.text}>Я бэкенд-разработчик из Казахстана, пишу в основном на Java/Php/Typescript. В 2024 году заканчивал курс "Java Backend" от яндекса практикума. И уже как 1.5 года работаю бэкенд-разработчиком удаленно на Европейскую компанию.
Свободное время занимаюсь музыкой, иногда если будет желание пишу свои песни используя пианино и электрогитару</p>
          </div>  
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/peter-paul-fortress-summer-dawn_1398-4598.jpg)' }}
                 aria-label="Аватар Валентины"
                 role="img"
               />
               <h3 className={style.name}>Валентина</h3>
             </div>
             <p className={style.text}>Живу в Санкт-Петербурге. Являюсь администратором портала и начальником IT-отдела Российского кардиологического общества, обожаю программирование и организацию , решать всякие задачи. Моя семья - это моя любовь и мое разностороннее хобби - у меня 6 детей (старшему 20 лет в марте, младшей 1,5 года)</p>
          </div> 
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://sdelanounas.ru/i/a/w/1/f_aW1nLmdlbGlvcGhvdG8uY29tL3NhbWFyYS80MV9zYW1hcmEuanBnP19faWQ9MTM3NDc3.jpeg)' }}
                 aria-label="Аватар Германа"
                 role="img"
               />
               <h3 className={style.name}>Герман</h3>
             </div>
             <p className={style.text}>Живу в Самаре. Работаю фирме, что реализует электротехнические товары. Из хобби - пою, играю на гитаре и укулеле,  занимаюсь силовым троеборьем)</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/view-moscow-kremlin_1398-4404.jpg)' }}
                 aria-label="Аватар Дарьи"
                 role="img"
               />
               <h3 className={style.name}>Дарья</h3>
             </div>
             <p className={style.text}>Живу в Москве. Работаю с 14-ого года в бывшем НИИ, сейчас ФМБА, на должности биолога. Решила сменить род деятель и попробовать себя в программировании. Люблю вышивать крестиком под кино/сериалы/аниме, вожусь с комнатными растениями, аквариумом, пытаюсь в цветоводство на даче.</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://i.pinimg.com/originals/dd/0c/82/dd0c826f28f3be63940cfcab3c43823a.png)' }}
                 aria-label="Аватар Дениса"
                 role="img"
               />
               <h3 className={style.name}>Денис</h3>
             </div>
             <p className={style.text}>Меня зовут Денис, мне 22, родом из Новосибирска, сейчас обитаю в Санкт-Петербурге. Работаю продуктом и дизом. Если кратко, то развиваю внутренний EdTech внутри лидирующей золотодобывающей компании) Все это совмещаю с учебной в ЖД университете. До этого успел поработать в фоксфорде, РЖД, ВК.</p>
          </div> 
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/red-boat-lake-near-mountain_198523-37.jpg)' }}
                 aria-label="Аватар Ивана"
                 role="img"
               />
               <h3 className={style.name}>Иван</h3>
             </div>
             <p className={style.text}>Меня зовут Иван, мне 33 года. Я родом из Казахстана, далее жил в Тульской области, но последние 12 лет проживал и работал в Сочи. У меня гуманитарное образование, однако по специальности я никогда не работал.

В Сочи я был занят в сфере туризма — что вполне логично для этого города 😊. Мне довелось своими глазами увидеть Олимпиаду.

Сейчас временно нахожусь в Канаде по работе. В свободное время увлекаюсь велоспортом, туризмом и, конечно же, ценю время, проведённое с семьёй.</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/peter-paul-fortress-summer-dawn_1398-4598.jpg)' }}
                 aria-label="Аватар Игната"
                 role="img"
               />
               <h3 className={style.name}>Игнат</h3>
             </div>
             <p className={style.text}>О себе</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/asian-woman-wearing-vietnam-culture-traditional-green-tea-field-doi-ang-khang-chiang-mai-thailand_335224-1159.jpg)' }}
                 aria-label="Аватар Лидии"
                 role="img"
               />
               <h3 className={style.name}>Лидия</h3>
             </div>
             <p className={style.text}>Я из Нижнего Новгорода, но уже больше года там не была. Сейчас путешествую. Посетила больше 10 стран и пока не собираюсь останавливаться. Сейчас живём во Вьетнаме. Все включая детей на удаленке)) Работала менеджером по продажам, но решила освоить новое для меня направление. Так что в программировании я с полного нуля). Зато отлично готовлю. Торты, выпечка, бездрожевой хлеб, пицца на биге, хинкали - всё это и многое другое. А ещё жизнь за рубежом научила делать творог и квасить капусту (мигранты меня поймут😂 ), а также уживаться с детьми 24/7 без садов и школ</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/peter-paul-fortress-summer-dawn_1398-4598.jpg)' }}
                 aria-label="Аватар Николая"
                 role="img"
               />
               <h3 className={style.name}>Николай</h3>
             </div>
             <p className={style.text}>О себе</p>
          </div>
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/christ-savior-cathedral-night-russia_1398-4450.jpg)' }}
                 aria-label="Аватар Станислава"
                 role="img"
               />
               <h3 className={style.name}>Станислав</h3>
             </div>
             <p className={style.text}>Я живу в Москве. За последние 10 лет сменил очень много профессий, пробуя себя в различных сферах. На данный момент работаю топ-мастером в небольшой сети барбершопов. Из хобби: играю на гитаре и барабанах, много читаю, занимаюсь спортом)</p>
          </div> 
          
          <div className={style.card}>
             <div className={style.metainfo}>
               <div 
                 className={style.avatar} 
                 style={{ backgroundImage: 'url(https://img.freepik.com/free-photo/beautiful-shot-snowy-hill-with-green-trees-clear-sky_181624-2026.jpg)' }}
                 aria-label="Аватар Юлии"
                 role="img"
               />
               <h3 className={style.name}>Юлия</h3>
             </div>
             <p className={style.text}>Контент-менеджер из Сибири. В свободное время вышиваю крестиком, пытаюсь учиться готовить, занимаюсь йогой и бесконечным поиском интересных новинок в уходовой косметике)</p>
          </div>
        </section>

    </main>
  );
};