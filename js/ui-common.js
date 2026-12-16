$(function () {
  // ============================================= main
  /* 인트로 영상 닫기 */
  function closeIntroVideo() {
    $('.intro-video').addClass('is-hide');
  }

  /* 인트로 영상 종료 시 닫기 */
  $('.intro-video video').on('ended', function () {
    closeIntroVideo();
  });

  /* 인트로 영상 닫기 버튼 */
  $('.intro-video .intro-close-btn').on('click', function () {
    closeIntroVideo();
  });
  // ----------------------------------------------home-start
  // #header.fixed 그림자
  function headerFixed() {
    if ($(window).scrollTop() > 0) {
      $('#header').addClass('fixed');
    } else {
      $('#header').removeClass('fixed');
    }
  }

  headerFixed();

  $(window).on('scroll', function () {
    headerFixed();
  });

  // PC 언어 메뉴 열기/닫기
  $('#header .top .lang-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const langWrap = $(this).closest('.lang-wrap');

    langWrap.toggleClass('on');
    $(this).attr('aria-expanded', langWrap.hasClass('on'));
  });

  // PC 언어 메뉴 안쪽 클릭 시 닫힘 방지
  $('#header .top .lang-wrap').on('click', function (e) {
    e.stopPropagation();
  });

  // PC 언어 메뉴 바깥 클릭 시 닫기
  $(document).on('click', function () {
    $('#header .top .lang-wrap').removeClass('on');
    $('#header .top .lang-btn').attr('aria-expanded', false);
  });

  // PC GNB depth2 열기/닫기
  let gnbTimer = 0;

  $('#header .gnb > li').on('mouseenter', function () {
    clearTimeout(gnbTimer);
    $('#header .gnb > li').removeClass('on');
    $(this).addClass('on');
  });

  $('#header .gnb > li').on('mouseleave', function () {
    gnbTimer = setTimeout(() => {
      $(this).removeClass('on');
    }, 200);
  });

  // 모바일 메뉴 열기
  $('#header .top .open-btn').on('click', function () {
    $('#header .m-wrap').addClass('on');
    $('body').addClass('m-menu-open');

    if ($('#header .m-gnb > li.on').length === 0) {
      $('#header .m-gnb > li').eq(0).addClass('on');
    }
  });

  // 모바일 메뉴 닫기
  $('#header .m-wrap .close-btn').on('click', function () {
    $('#header .m-wrap').removeClass('on');
    $('#header .m-lang').removeClass('on');
    $('body').removeClass('m-menu-open');
  });

  // 모바일 언어 메뉴 열기/닫기
  $('#header .m-wrap .m-lang-btn').on('click', function () {
    $('#header .m-lang').toggleClass('on');
  });

  // 모바일 1depth 클릭 시 depth2 변경
  $('#header .m-gnb > li > a').on('click', function (e) {
    e.preventDefault();
    $('#header .m-gnb > li').removeClass('on');
    $(this).parent().addClass('on');
  });
  // ------------------------------------------------main-visual
  // 메인비주얼 날씨 아이콘 클래스
  function getWeatherIconClass(weatherMain) {
    if (weatherMain === 'Clear') {
      return 'weather-sunny';
    }

    if (
      weatherMain === 'Rain' ||
      weatherMain === 'Drizzle' ||
      weatherMain === 'Thunderstorm'
    ) {
      return 'weather-rain';
    }

    if (weatherMain === 'Snow') {
      return 'weather-snow';
    }

    return 'weather-cloud';
  }

  // 메인비주얼 현재 시간 표시
  function updateWeatherCurrentTime() {
    const nowDate = new Date();
    const year = nowDate.getFullYear();
    const month = String(nowDate.getMonth() + 1).padStart(2, '0');
    const day = String(nowDate.getDate()).padStart(2, '0');
    const hour = nowDate.getHours();
    const minute = String(nowDate.getMinutes()).padStart(2, '0');
    const period = hour < 12 ? 'AM' : 'PM';
    const displayHour = hour % 12 === 0 ? 12 : hour % 12;

    $('.main-visual .weather-date').text(
      year +
        '-' +
        month +
        '-' +
        day +
        ' ' +
        period +
        ' ' +
        displayHour +
        ':' +
        minute,
    );
  }

  // 메인비주얼 날씨 불러오기
  function loadMainVisualWeather() {
    const weatherBox = $('.main-visual .visual-weather');
    const requestUrl =
      'https://api.openweathermap.org/data/2.5/weather?lat=37.376&lon=128.671&appid=e226c860ec487b3b619d17b6afed6d7a&units=metric&lang=kr';

    if (!weatherBox.length) {
      return;
    }

    weatherBox
      .find('.weather-icon')
      .attr('class', 'weather-icon weather-cloud');

    $.ajax({
      url: requestUrl,
      method: 'GET',
      dataType: 'json',
      success: function (data) {
        const temperature = Math.round(data.main.temp);
        const weatherMain = data.weather[0].main;
        const weatherText = data.weather[0].description;
        const weatherIconClass = getWeatherIconClass(weatherMain);

        console.log('날씨데이터 전송성공');

        weatherBox
          .find('.weather-icon')
          .attr('class', 'weather-icon ' + weatherIconClass);
        weatherBox.find('.weather-temp').text(temperature + '℃');
      },
      error: function () {
        weatherBox
          .find('.weather-icon')
          .attr('class', 'weather-icon weather-cloud');
        weatherBox.find('.weather-temp').text('--℃');
      },
    });
  }

  loadMainVisualWeather();
  updateWeatherCurrentTime();

  setInterval(function () {
    updateWeatherCurrentTime();
  }, 1000);

  // --------------------------메일비주얼 예약창

  // 메인비주얼 예약창

  $(function () {
    const todayDate = new Date();
    const tomorrowDate = addDate(todayDate, 1);

    let viewYear = todayDate.getFullYear();
    let viewMonth = todayDate.getMonth();
    let selectedCheckin = cloneDate(todayDate);
    let selectedCheckout = cloneDate(tomorrowDate);
    let tempCheckin = cloneDate(todayDate);
    let tempCheckout = cloneDate(tomorrowDate);

    /* 날짜 복사 */
    function cloneDate(date) {
      return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }

    /* 날짜 더하기 */
    function addDate(date, addDay) {
      const resultDate = cloneDate(date);

      resultDate.setDate(resultDate.getDate() + addDay);

      return resultDate;
    }

    /* 날짜 형식 만들기 */
    function formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');

      return year + '-' + month + '-' + day;
    }

    /* 같은 날짜 확인 */
    function isSameDate(dateA, dateB) {
      return formatDate(dateA) === formatDate(dateB);
    }

    /* 예약 날짜 오늘 기준 초기 설정 */
    function setTodayReserveDate() {
      $('.main-visual .date-btn .value').text(
        formatDate(selectedCheckin) + ' - ' + formatDate(selectedCheckout),
      );
      $('.main-visual .checkin-value').val(formatDate(selectedCheckin));
      $('.main-visual .checkout-value').val(formatDate(selectedCheckout));
      $('.main-visual .calendar-check .checkin').text(
        formatDate(selectedCheckin),
      );
      $('.main-visual .calendar-check .checkout').text(
        formatDate(selectedCheckout),
      );
    }

    /* 예약 패널 닫기 */
    function closeReservePanels() {
      $('.main-visual .reserve-item.hotel').removeClass('on');
      $('.main-visual .reserve-item.date').removeClass('on');
    }

    /* 선택 날짜 표시 */
    function updateSelectedText() {
      $('.main-visual .calendar-check .checkin').text(formatDate(tempCheckin));

      if (tempCheckout) {
        $('.main-visual .calendar-check .checkout').text(
          formatDate(tempCheckout),
        );
      } else {
        $('.main-visual .calendar-check .checkout').text('체크아웃 선택');
      }
    }

    /* 달력 그리기 */
    function renderCalendar() {
      const firstDate = new Date(viewYear, viewMonth, 1);
      const lastDate = new Date(viewYear, viewMonth + 1, 0);
      const startDay = firstDate.getDay();
      const lastDay = lastDate.getDate();
      const calendarDays = $('.main-visual .calendar-days');

      $('.main-visual .calendar-title').text(
        viewYear + '.' + String(viewMonth + 1).padStart(2, '0'),
      );

      calendarDays.empty();

      for (let i = 0; i < startDay; i += 1) {
        calendarDays.append('<span class="calendar-blank"></span>');
      }

      for (let day = 1; day <= lastDay; day += 1) {
        const date = new Date(viewYear, viewMonth, day);
        const dateText = formatDate(date);
        const dayButton = $(
          '<button type="button" class="calendar-day"></button>',
        );

        dayButton.text(day);
        dayButton.attr('data-date', dateText);

        if (tempCheckin && isSameDate(date, tempCheckin)) {
          dayButton.addClass('is-start');
        }

        if (tempCheckout && isSameDate(date, tempCheckout)) {
          dayButton.addClass('is-end');
        }

        if (
          tempCheckin &&
          tempCheckout &&
          date > tempCheckin &&
          date < tempCheckout
        ) {
          dayButton.addClass('is-range');
        }

        calendarDays.append(dayButton);
      }

      updateSelectedText();
    }

    /* 날짜 문자에서 Date 만들기 */
    function parseDate(dateText) {
      const parts = dateText.split('-');
      const year = Number(parts[0]);
      const month = Number(parts[1]) - 1;
      const day = Number(parts[2]);

      return new Date(year, month, day);
    }

    setTodayReserveDate();
    renderCalendar();

    /* 예약창 내부 클릭 전파 차단 */
    $('.main-visual .visual-reserve').on('click', function (event) {
      event.stopPropagation();
    });

    /* 호텔 목록 열기 */
    $('.main-visual .hotel-btn').on('click', function () {
      const reserveItem = $(this).closest('.reserve-item');

      $('.main-visual .reserve-item.date').removeClass('on');
      reserveItem.toggleClass('on');
    });

    /* 호텔 선택 */
    $('.main-visual .hotel-list button').on('click', function () {
      const text = $(this).text().trim();
      const value = $(this).attr('data-value');

      $('.main-visual .hotel-btn .value').text(text);
      $('.main-visual .hotel-value').val(value);
      $('.main-visual .reserve-item.hotel').removeClass('on');
    });

    /* 날짜 선택창 열기 */
    $('.main-visual .date-btn').on('click', function () {
      const reserveItem = $(this).closest('.reserve-item');

      tempCheckin = cloneDate(selectedCheckin);
      tempCheckout = cloneDate(selectedCheckout);
      viewYear = selectedCheckin.getFullYear();
      viewMonth = selectedCheckin.getMonth();

      $('.main-visual .reserve-item.hotel').removeClass('on');
      reserveItem.toggleClass('on');

      renderCalendar();
    });

    /* 이전 달 */
    $('.main-visual .calendar-prev').on('click', function () {
      viewMonth -= 1;

      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear -= 1;
      }

      renderCalendar();
    });

    /* 다음 달 */
    $('.main-visual .calendar-next').on('click', function () {
      viewMonth += 1;

      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear += 1;
      }

      renderCalendar();
    });

    /* 날짜 선택 */
    $('.main-visual .calendar-days').on('click', '.calendar-day', function () {
      const clickedDate = parseDate($(this).attr('data-date'));

      if (!tempCheckin || tempCheckout) {
        tempCheckin = clickedDate;
        tempCheckout = null;
      } else if (clickedDate < tempCheckin) {
        tempCheckout = tempCheckin;
        tempCheckin = clickedDate;
      } else {
        tempCheckout = clickedDate;
      }

      renderCalendar();
    });

    /* 날짜 선택 완료 */
    $('.main-visual .select-btn').on('click', function () {
      if (tempCheckin && tempCheckout) {
        selectedCheckin = cloneDate(tempCheckin);
        selectedCheckout = cloneDate(tempCheckout);

        $('.main-visual .date-btn .value').text(
          formatDate(selectedCheckin) + ' - ' + formatDate(selectedCheckout),
        );
        $('.main-visual .checkin-value').val(formatDate(selectedCheckin));
        $('.main-visual .checkout-value').val(formatDate(selectedCheckout));
        $('.main-visual .calendar-check .checkin').text(
          formatDate(selectedCheckin),
        );
        $('.main-visual .calendar-check .checkout').text(
          formatDate(selectedCheckout),
        );
        $('.main-visual .reserve-item.date').removeClass('on');
      }
    });

    /* 인원 증가 */
    $('.main-visual .count-up').on('click', function () {
      const reserveItem = $(this).closest('.reserve-item');
      const number = reserveItem.find('.number');
      const input = reserveItem.find('.count-value');
      const maxNumber = Number(reserveItem.attr('data-max'));
      const currentNumber = Number(number.text());

      if (currentNumber < maxNumber) {
        number.text(currentNumber + 1);
        input.val(currentNumber + 1);
      }
    });

    /* 인원 감소 */
    $('.main-visual .count-down').on('click', function () {
      const reserveItem = $(this).closest('.reserve-item');
      const number = reserveItem.find('.number');
      const input = reserveItem.find('.count-value');
      const minNumber = Number(reserveItem.attr('data-min'));
      const currentNumber = Number(number.text());

      if (currentNumber > minNumber) {
        number.text(currentNumber - 1);
        input.val(currentNumber - 1);
      }
    });

    /* 예약창 바깥 클릭 시 닫기 */
    $(document).on('click', function () {
      closeReservePanels();
    });
  });
  // ------------------------------------------card
  // 하이원 리조트 카드 클릭
  $('.main-card a').on('click', function (e) {
    const card = $(this).parent();

    if (!card.hasClass('on')) {
      e.preventDefault();
      card.addClass('on').siblings().removeClass('on');
    }
  });
  // -----------------------------------------tab

  // 패키지&프로모션 탭
  $('.main-tab .tab-menu button').on('click', function () {
    const mainTab = $(this).closest('.main-tab');
    const index = $(this).parent().index();

    mainTab.find('.tab-menu li').removeClass('active');
    $(this).parent().addClass('active');

    mainTab.find('.tab-panel').removeClass('active');
    mainTab.find('.tab-panel').eq(index).addClass('active');
  });

  // --------------------------------------------------------quick
  // 퀵메뉴 접기/펼치기
  $('.main-quick .quick-arrow').on('click', function () {
    const mainQuick = $(this).closest('.main-quick');

    mainQuick.toggleClass('on');

    if (mainQuick.hasClass('on')) {
      $(this).find('.blind').text('퀵메뉴 펼치기');
    } else {
      $(this).find('.blind').text('퀵메뉴 접기');
    }
  });
  // ------------------------------------------------------footer
  // footer 패밀리 사이트 열기/닫기
  $('#footer .family-site .family-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const familySite = $(this).closest('.family-site');
    familySite.toggleClass('on');
  });

  // footer 패밀리 사이트 안쪽 클릭 시 닫힘 방지
  $('#footer .family-site').on('click', function (e) {
    e.stopPropagation();
  });

  // footer 패밀리 사이트 바깥 클릭 시 닫기
  $(document).on('click', function () {
    $('#footer .family-site').removeClass('on');
  });

  // footer top 버튼 보이기/숨기기
  function topButtonShow() {
    const topBtn = $('#footer .bottom .top-btn');
    const windowWidth = $(window).width();

    if (windowWidth <= 1200) {
      topBtn.hide();
      return;
    }

    if ($(window).scrollTop() >= 200) {
      topBtn.stop(true, true).fadeIn(200);
    } else {
      topBtn.stop(true, true).fadeOut(200);
    }
  }

  topButtonShow();

  $(window).on('scroll resize', function () {
    topButtonShow();
  });

  // footer top 버튼 클릭 시 상단 이동
  $('#footer .bottom .top-btn').on('click', function (e) {
    e.preventDefault();

    $('html, body').animate(
      {
        scrollTop: 0,
      },
      400,
    );
  });

  // ======================================= sub
  // =============== 지도팝업

  $('.map-wrap .map').on('click', function (e) {
    e.preventDefault();

    $(this).closest('.filter').find('a').not(this).removeClass('on');
    $(this).toggleClass('on');

    $('.map-wrap .map-popup').addClass('active');
  });
  $('.room .map-popup .pin-btn').on('click', function () {
    const targetSpot = $(this).parent();

    // 다른 부모 상자들의 .on은 지우고
    $('.room .map-popup > div').not(targetSpot).removeClass('on');

    // 정확하게 '부모 상자'에 .on을 켰다 껐다(Toggle) 합니다!
    targetSpot.toggleClass('on');
  });

  // 지도 닫기
  $('.map-wrap .close-btn').on('click', function () {
    $('.map-wrap .map-popup').removeClass('active');
  });

  // =============== 스탠다드 스와이퍼
  const standard = new Swiper('.room .standard .swiper', {
    loop: true,
    slidesPerView: 3,
    spaceBetween: 25,
    navigation: {
      nextEl: '.standard .swiper-button-next',
      prevEl: '.standard .swiper-button-prev',
    },
    // 페이지네이션 분수(fraction) 설정
    pagination: {
      // 스와이퍼버튼이랑 페이지네이션 위치 때문에 스와이퍼 안에 안넣고 따로 뺐음
      // 그래서 앞에 부모인 standard 꼭 붙혀줘야됨
      // 안붙히면 위에 다른 스와이퍼가 있을때 그 스와이퍼 버튼이 인식하게 됨
      el: '.standard .swiper-pagination',
      type: 'fraction',
    },
    breakpoints: {
      360: { slidesPerView: 1 },
      768: { slidesPerView: 1.5 },
      1200: { slidesPerView: 3 },
    },
  });

  // =============== 스위트 객실스와이퍼
  const bottom = new Swiper('.room .suite .swiper', {
    loop: true,
    navigation: {
      nextEl: '.suite .swiper-button-next',
      prevEl: '.suite .swiper-button-prev',
    },
    pagination: {
      el: '.suite .swiper-pagination',
      type: 'fraction',
    },
    slidesPerView: 3,
    spaceBetween: 25,
    breakpoints: {
      360: { slidesPerView: 1 },
      768: { slidesPerView: 1.5 },
      1200: { slidesPerView: 3 },
    },
  });

  // =============== 공지사항 페이지 검색 셀렉-커스텀
  $('.notice .select-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(this).closest('.select-custom').toggleClass('is-active');
  });

  // 제목, 내용 클릭 시 글자 바꾸고 닫히기
  $('.notice .select-custom .select-list a').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    // 클릭한 글자 복사해서 버튼에 집어넣기
    var selectText = $(this).text();
    $(this).closest('.select-custom').find('.select-btn').text(selectText);
    // 셀렉트 박스 닫기
    $(this).closest('.select-custom').removeClass('is-active');
  });

  //바깥 영역 클릭하면 셀렉트 박스 자동으로 닫히기
  $(document).on('click', function () {
    $('.notice .select-custom').removeClass('is-active');
  });

  // =============== 공지사항 페이지네이션 숫자 클릭 후 유지
  $('.notice .pagination .page-num').on('click', function (e) {
    e.preventDefault();
    $('.notice .pagination .page-num').removeClass('active');
    $(this).addClass('active');
  });

  // =============== 웰니스 프로그램 스와이퍼
  const program = new Swiper('.wellness .program .swiper', {
    loop: true,
    slidesPerView: 1,
    navigation: {
      nextEl: '.program .swiper-button-next',
      prevEl: '.program .swiper-button-prev',
    },
    // 페이지네이션 분수(fraction) 설정
    pagination: {
      // 스와이퍼버튼이랑 페이지네이션 위치 때문에 스와이퍼 안에 안넣고 따로 뺐음
      // 그래서 앞에 부모인 standard 꼭 붙혀줘야됨
      // 안붙히면 위에 다른 스와이퍼가 있을때 그 스와이퍼 버튼이 인식하게 됨
      el: '.program .swiper-pagination',
      type: 'fraction',
    },
    breakpoints: {
      1200: { slidesPerView: 1 },
    },
  });

  // =============== 요금할인 셀렉-커스텀
  $('.discount .select-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(this).closest('.select-custom').toggleClass('is-active');
  });

  // 제목, 내용 클릭 시 글자 바꾸고 닫히기
  $('.discount .select-custom .select-list a').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();

    // 클릭한 글자 복사해서 버튼에 집어넣기
    var selectText = $(this).text();
    $(this).closest('.select-custom').find('.select-btn').text(selectText);
    // 셀렉트 박스 닫기
    $(this).closest('.select-custom').removeClass('is-active');
  });

  //바깥 영역 클릭하면 셀렉트 박스 자동으로 닫히기
  $(document).on('click', function () {
    $('.discount .select-custom').removeClass('is-active');
  });
});
