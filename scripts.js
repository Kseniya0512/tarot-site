/* ========================================
   TAROT WEBSITE - JAVASCRIPT
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM загружен!');
    
    // === ПОСЛАНИЯ КАРТ — 30 ТЕКСТОВ ===
    var cardMessages = [
        { icon: '🌑', title: 'Карта Тени', text: 'Ты чувствуешь больше, чем показываешь. Сейчас рядом с тобой есть ситуация или человек, где не всё так прозрачно, как кажется.', advice: '✨ Если откликнулось — я могу посмотреть глубже именно твою ситуацию.' },
        { icon: '🔮', title: 'Карта Развилки', text: 'Ты находишься на этапе, где многое может повернуться в твою сторону… но есть момент, который ты упускаешь.', advice: '✨ Хочешь понять, какой вариант приведёт к нужному результату — задай свой вопрос.' },
        { icon: '🐈', title: 'Карта Высвобождения', text: 'Ты слишком долго держишь это внутри. Мысли возвращаются по кругу, и это уже начинает забирать энергию.', advice: '✨ Я могу помочь расшифровать это через расклад.' },
        { icon: '⚡', title: 'Карта Истины', text: 'Ты уже знаешь ответ. Просто не хочешь его принимать. И чем дольше ты откладываешь — тем сильнее ситуация будет давить.', advice: '✨ Хочешь честно посмотреть, что происходит на самом деле?' },
        { icon: '🌪️', title: 'Карта Скрытого', text: 'Здесь замешано больше, чем кажется на первый взгляд. Есть скрытый фактор, который влияет на ситуацию.', advice: '✨ Я могу показать, что именно остаётся за кадром.' },
        { icon: '🚪', title: 'Карта Порога', text: 'Ты стоишь на пороге перемен. Но есть страх сделать шаг — и он держит тебя на месте.', advice: '✨ Давай посмотрим, что ждёт тебя, если ты пойдёшь дальше.' },
        { icon: '🌙', title: 'Лунное Послание', text: 'Кто-то из твоего окружения говорит не всё. Ты это чувствуешь — где-то в груди, в животе.', advice: '✨ Правда уже рядом. Готова ли ты её увидеть?' },
        { icon: '⭐', title: 'Звёздный Знак', text: 'Вселенная уже послала тебе знак. Ты его видела, но отмахнулась. «Совпадение», — сказала ты.', advice: '✨ Я помогу расшифровать то, что вселенная шепчет тебе.' },
        { icon: '🗝️', title: 'Ключ', text: 'Ты ищешь ответ снаружи. Но он внутри. Проблема в том, что ты закрыла дверь к своей интуиции.', advice: '✨ Я могу помочь тебе найти этот ключ.' },
        { icon: '🌀', title: 'Спираль', text: 'Одна и та же ситуация повторяется снова и снова. Это не случайность — это урок.', advice: '✨ Давай посмотрим, что вселенная пытается тебе показать.' },
        { icon: '💔', title: 'Разбитое Сердце', text: 'Ты всё ещё держишься за то, что должно было уйти давно. Страх одиночества сильнее желания быть счастливой.', advice: '✨ Готова ли ты отпустить и посмотреть, что ждёт впереди?' },
        { icon: '🎭', title: 'Маска', text: 'Ты носишь маску для других. Но кто ты, когда остаёшься одна?', advice: '✨ Я могу помочь тебе снять эту маску.' },
        { icon: '⏳', title: 'Время', text: 'Ты ждёшь «подходящего момента». Но его не будет. Время — сейчас.', advice: '✨ Момент настал. Готова ли ты действовать?' },
        { icon: '🌊', title: 'Прилив', text: 'Эмоции накрывают тебя волной. Ты пытаешься контролировать, но они сильнее.', advice: '✨ Давай разберёмся, что скрывается под этой волной.' },
        { icon: '🦋', title: 'Трансформация', text: 'Ты в процессе превращения. Как бабочка в коконе — сейчас темно и тесно. Но это не конец.', advice: '✨ Я могу показать, кем ты станешь после этой трансформации.' },
        { icon: '🔥', title: 'Огонь', text: 'Внутри тебя горит огонь. Но ты его прячешь, тушишь, извиняешься за него.', advice: '✨ Готова ли ты позволить себе сиять?' },
        { icon: '🌫️', title: 'Туман', text: 'Ты не видишь пути. Всё в тумане. Но это не значит, что пути нет.', advice: '✨ Я могу посветить тебе в этом тумане.' },
        { icon: '💎', title: 'Кристалл', text: 'Ты ценнее, чем думаешь. Но ты позволяешь другим решать, сколько ты стоишь.', advice: '✨ Давай посмотрим, какова твоя настоящая ценность.' },
        { icon: '🎯', title: 'Стрела', text: 'Ты целишься не туда. Тратишь энергию на то, что не твоё.', advice: '✨ Я могу показать, где твоя настоящая цель.' },
        { icon: '🌈', title: 'Радуга', text: 'После бури всегда приходит солнце. Ты прошла через шторм.', advice: '✨ Готова ли ты увидеть свет после тьмы?' },
        { icon: '🧭', title: 'Компас', text: 'Ты заблудилась. Но у тебя есть внутренний компас. Проблема в том, что ты разучилась ему доверять.', advice: '✨ Я помогу тебе снова найти север.' },
        { icon: '📦', title: 'Коробка', text: 'Ты живёшь в коробке, которую сама себе построила. «Так безопаснее», — говоришь ты.', advice: '✨ Готова ли ты выйти за пределы?' },
        { icon: '🎪', title: 'Иллюзия', text: 'То, что ты видишь — не вся правда. Есть второй план, третий, четвёртый.', advice: '✨ Я могу показать, что за занавесом.' },
        { icon: '🌺', title: 'Цветение', text: 'Ты расцветаешь. Но есть что-то, что мешает раскрыться полностью.', advice: '✨ Давай найдём и уберём то, что мешает.' },
        { icon: '🪞', title: 'Зеркало', text: 'Ты смотришь в зеркало и видишь не себя. Ты видишь то, что хотят видеть другие.', advice: '✨ Я могу помочь тебе увидеть себя настоящую.' },
        { icon: '🎨', title: 'Холст', text: 'Твоя жизнь — это холст. И ты — художник. Но почему-то ты позволяешь другим рисовать на нём.', advice: '✨ Готова ли ты взять кисть в свои руки?' },
        { icon: '🌌', title: 'Бездна', text: 'Ты заглянула в бездну. И она заглянула в тебя. Теперь ты боишься. Но бояться — нормально.', advice: '✨ Я могу помочь тебе пройти через этот страх.' },
        { icon: '🎼', title: 'Мелодия', text: 'Внутри тебя играет мелодия. Но ты её заглушаешь. «Не время», — говоришь ты.', advice: '✨ Готова ли ты услышать свою песню?' },
        { icon: '🧩', title: 'Пазл', text: 'У тебя есть кусочки. Но ты не видишь картины. Потому что пытаешься собрать чужой пазл.', advice: '✨ Я могу помочь тебе увидеть полную картину.' },
        { icon: '🚀', title: 'Старт', text: 'Ты готова к взлёту. Но есть один якорь, который держит тебя на земле.', advice: '✨ Давай найдём этот якорь и отпустим его.' }
    ];

    var followUpMessages = [
        "Ты уже получил(а) знак. Но это только часть картины.",
        "Это послание — лишь верхушка айсберга.",
        "Карты показали начало. Хочешь увидеть продолжение?",
        "Ты почувствовал(а) отклик? Это не случайно.",
        "Вселенная говорит с тобой. Готова ли ты услышать больше?"
    ];

    // === НАХОДИМ КАРТЫ ===
    var cards = document.querySelectorAll('.mystic-card');
    console.log('🎴 Найдено карт:', cards.length);
    
    if (cards.length === 0) {
        console.error('❌ Карты не найдены! Проверь HTML');
        return;
    }

    // === ВЕСИМ СЛУШАТЕЛИ НА КАРТЫ ===
    var cardSelected = false;
    
    for (var i = 0; i < cards.length; i++) {
        (function(index) {
            var card = cards[index];
            
            // Делаем карту кликабельной
            card.style.cursor = 'pointer';
            
            card.addEventListener('click', function() {
                console.log('🃏 Клик по карте!', index);
                
                if (cardSelected) {
                    console.log('Уже выбрана карта!');
                    return;
                }
                
                cardSelected = true;
                console.log('✅ Карта выбрана');
                
                // Случайное сообщение
                var randomIndex = Math.floor(Math.random() * cardMessages.length);
                var message = cardMessages[randomIndex];
                console.log('✨ Сообщение:', message.title);
                
                // Переворот карты
                this.classList.add('flipped');
                console.log('🔄 Карта перевёрнута');
                
                // Находим элементы для сообщения
                var messageIcon = document.getElementById('messageIcon');
                var messageTitle = document.getElementById('messageTitle');
                var messageText = document.getElementById('messageText');
                var messageAdvice = document.getElementById('messageAdvice');
                var cardMessage = document.getElementById('cardMessage');
                
                console.log('Элементы:', {
                    icon: !!messageIcon,
                    title: !!messageTitle,
                    text: !!messageText,
                    advice: !!messageAdvice,
                    message: !!cardMessage
                });
                
                if (messageIcon && messageTitle && messageText && messageAdvice && cardMessage) {
                    // Заполняем сообщение
                    messageIcon.textContent = message.icon;
                    messageTitle.textContent = message.title;
                    messageText.textContent = message.text;
                    messageAdvice.textContent = message.advice;
                    
                    // Показываем сообщение
                    cardMessage.classList.add('visible');
                    console.log('✅ Сообщение показано!');
                    
                    // Прокрутка к сообщению
                    setTimeout(function() {
                        cardMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }, 300);
                    
                    // Мини-дожим через 2 секунды
                    setTimeout(function() {
                        var followUpIndex = Math.floor(Math.random() * followUpMessages.length);
                        var followUp = document.createElement('p');
                        followUp.textContent = followUpMessages[followUpIndex];
                        followUp.style.cssText = 'color: #d4af37; font-style: italic; margin-top: 20px; padding-top: 20px; border-top: 1px solid rgba(212, 175, 55, 0.3);';
                        
                        var messageContent = cardMessage.querySelector('.message-content');
                        if (messageContent) {
                            messageContent.appendChild(followUp);
                        }
                        
                        // Показываем CTA
                        var magicCTA = document.getElementById('magicCTA');
                        if (magicCTA) {
                            magicCTA.style.opacity = '1';
                            magicCTA.style.transform = 'translateY(0)';
                        }
                    }, 2000);
                } else {
                    console.error('❌ Элементы не найдены!');
                }
                
                // Блокируем остальные карты
                for (var j = 0; j < cards.length; j++) {
                    if (cards[j] !== this) {
                        cards[j].classList.add('disabled');
                    }
                }
            });
        })(i);
    }
    
    console.log('✅ Слушатели добавлены на карты');
    
    // === МОДАЛЬНОЕ ОКНО ===
    var modal = document.getElementById('questionModal');
    var btnFreeQuestion = document.getElementById('btnFreeQuestion');
    var btnClose = document.getElementById('modalClose');
    var questionForm = document.getElementById('questionForm');
    
    if (btnFreeQuestion && modal) {
        btnFreeQuestion.addEventListener('click', function() {
            modal.classList.add('visible');
        });
    }
    
    if (btnClose && modal) {
        btnClose.addEventListener('click', function() {
            modal.classList.remove('visible');
        });
    }
    
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.remove('visible');
            }
        });
    }
    
    if (questionForm) {
        questionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            questionForm.innerHTML = '<div style="text-align: center; padding: 40px;"><span style="font-size: 3rem; display: block; margin-bottom: 20px;">✨</span><h4 style="color: #d4af37; font-size: 1.5rem; margin-bottom: 15px;">Вопрос отправлен!</h4><p style="color: #a0a0a0;">Я отвечу тебе в течение 24 часов.</p></div>';
            setTimeout(function() {
                if (modal) modal.classList.remove('visible');
            }, 3000);
        });
    }
    
    // === КАРТА ДНЯ ===
    var tarotCards = [
        { number: '0', name: 'Шут', emoji: '🤡', meaning: 'Спонтанность, свобода, начало пути', advice: 'Доверьтесь вселенной!' },
        { number: 'I', name: 'Маг', emoji: '🎩', meaning: 'Сила воли, мастерство', advice: 'У вас есть все ресурсы!' },
        { number: 'II', name: 'Жрица', emoji: '🌙', meaning: 'Интуиция, тайна', advice: 'Слушайте внутренний голос!' },
        { number: 'III', name: 'Императрица', emoji: '👑', meaning: 'Изобилие, творчество', advice: 'Время создавать!' },
        { number: 'IV', name: 'Император', emoji: '🏰', meaning: 'Стабильность, власть', advice: 'Возьмите контроль!' }
    ];
    
    var btnDrawCard = document.getElementById('btnDrawCard');
    var drawnCard = document.getElementById('drawnCard');
    var cardReveal = document.getElementById('cardReveal');
    
    if (btnDrawCard) {
        btnDrawCard.addEventListener('click', function() {
            var randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
            
            if (drawnCard) {
                drawnCard.querySelector('.card-front').innerHTML = '<div class="card-number">' + randomCard.number + '</div><div class="card-image">' + randomCard.emoji + '</div><div class="card-name-small">' + randomCard.name + '</div>';
                drawnCard.classList.add('flipped');
            }
            
            if (cardReveal) {
                setTimeout(function() {
                    document.getElementById('cardName').textContent = randomCard.number + '. ' + randomCard.name;
                    document.getElementById('cardMeaning').textContent = randomCard.meaning;
                    document.getElementById('cardAdvice').textContent = '💫 ' + randomCard.advice;
                    cardReveal.classList.add('visible');
                }, 400);
            }
            
            this.disabled = true;
            this.innerHTML = '<span class="btn-text">Приходите завтра!</span>';
        });
    }
    
    // === КОТ ОРИОН ===
    var cat = document.querySelector('.cat-sitting');
    if (cat) {
        cat.addEventListener('click', function() {
            var messages = ["Мяу! 🐾", "Орион чувствует... 🌙", "Доверься интуиции ✨"];
            var msg = messages[Math.floor(Math.random() * messages.length)];
            var catMsg = document.querySelector('.cat-message');
            if (catMsg) catMsg.textContent = msg;
        });
    }
    
    // === МУЗЫКА ===
    var musicToggle = document.getElementById('musicToggle');
    var ambientMusic = document.getElementById('ambientMusic');
    
    if (musicToggle && ambientMusic) {
        musicToggle.addEventListener('click', function() {
            if (ambientMusic.paused) {
                ambientMusic.play();
                this.style.opacity = '1';
            } else {
                ambientMusic.pause();
                this.style.opacity = '0.5';
            }
        });
    }
    
    console.log('%c✦ Astra Insight Tarot ✦', 'color: #d4af37; font-size: 20px; font-weight: bold;');
});
