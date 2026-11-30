/* =========================================
   은화 사주타로 - 오늘의 카드 뽑기
   ========================================= */
(function () {
  'use strict';

  // 메이저 아르카나 12장 + 한 줄 메시지 (자유롭게 수정/추가하세요)
  var DECK = [
    { name: '별', en: 'THE STAR', keyword: '희망', msg: '조용히 품어온 바람이 다시 빛을 찾는 날이에요. 작은 기대를 놓지 마세요.' },
    { name: '태양', en: 'THE SUN', keyword: '활력', msg: '마음을 숨기지 않을수록 일이 풀려요. 오늘은 솔직함이 가장 큰 무기예요.' },
    { name: '달', en: 'THE MOON', keyword: '직감', msg: '불확실한 마음이 들어도 괜찮아요. 서두르기보다 내 직감을 한 번 더 들어보세요.' },
    { name: '세계', en: 'THE WORLD', keyword: '완성', msg: '하나의 흐름이 매듭지어지는 시기예요. 스스로를 칭찬해 줄 차례예요.' },
    { name: '연인', en: 'THE LOVERS', keyword: '선택', msg: '마음이 가는 쪽과 머리가 가리키는 쪽, 오늘은 그 사이에서 진짜 원하는 걸 찾아보세요.' },
    { name: '마법사', en: 'THE MAGICIAN', keyword: '시작', msg: '필요한 재료는 이미 손에 있어요. 미뤄둔 일을 오늘 첫 걸음만이라도 떼어보세요.' },
    { name: '여사제', en: 'THE HIGH PRIESTESS', keyword: '내면', msg: '말보다 침묵이 많은 걸 알려주는 날이에요. 조용한 시간을 꼭 가져보세요.' },
    { name: '여황제', en: 'THE EMPRESS', keyword: '풍요', msg: '나를 돌보는 만큼 주변도 따뜻해져요. 오늘은 스스로에게 다정해지세요.' },
    { name: '운명의 수레바퀴', en: 'WHEEL OF FORTUNE', keyword: '전환', msg: '흐름이 바뀌는 신호가 보여요. 예상 밖의 기회를 가볍게 흘려보내지 마세요.' },
    { name: '절제', en: 'TEMPERANCE', keyword: '균형', msg: '너무 앞서지도, 멈추지도 않는 속도가 정답이에요. 균형을 맞춰보세요.' },
    { name: '힘', en: 'STRENGTH', keyword: '용기', msg: '부드러움이 가장 단단한 힘이 되는 날이에요. 조급함 대신 여유를 선택하세요.' },
    { name: '전차', en: 'THE CHARIOT', keyword: '전진', msg: '방향만 분명하다면 속도는 자연히 붙어요. 목표 하나에 집중해 보세요.' }
  ];

  var cards = document.querySelectorAll('.tcard');
  var result = document.getElementById('result');
  var resetBtn = document.getElementById('resetBtn');
  if (!cards.length || !result) return;

  var elName = result.querySelector('[data-result="name"]');
  var elKeyword = result.querySelector('[data-result="keyword"]');
  var elMsg = result.querySelector('[data-result="msg"]');
  var drawn = false;

  function pick(index) {
    if (drawn) return;
    drawn = true;

    var card = DECK[Math.floor(Math.random() * DECK.length)];

    cards.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === index) {
        btn.classList.add('is-open');
        btn.querySelector('.card-name').textContent = card.name;
        btn.querySelector('.card-en').textContent = card.en;
        btn.setAttribute('aria-label', '선택한 카드: ' + card.name);
      } else {
        btn.classList.add('is-dim');
      }
    });

    elName.textContent = card.name;
    elKeyword.textContent = card.keyword;
    elMsg.textContent = card.msg;

    // 카드가 뒤집힌 뒤 결과 표시
    setTimeout(function () {
      result.hidden = false;
    }, 650);
  }

  function reset() {
    drawn = false;
    result.hidden = true;
    cards.forEach(function (btn, i) {
      btn.disabled = false;
      btn.classList.remove('is-open', 'is-dim');
      btn.setAttribute('aria-label', (i + 1) + '번 카드 뽑기');
    });
    // 뒤집힘이 끝난 후 앞면 텍스트 비우기
    setTimeout(function () {
      cards.forEach(function (btn) {
        btn.querySelector('.card-name').textContent = '';
        btn.querySelector('.card-en').textContent = '';
      });
    }, 800);
    cards[0].focus();
  }

  cards.forEach(function (btn, i) {
    btn.addEventListener('click', function () { pick(i); });
  });
  if (resetBtn) resetBtn.addEventListener('click', reset);
})();
