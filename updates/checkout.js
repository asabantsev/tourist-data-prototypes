const variant = document.body.dataset.variant;
const longList = document.body.dataset.list === 'long' || new URLSearchParams(location.search).get('list') === 'long';
const suggestAllFields = longList && (variant === 'c' || variant === 'd');
if (variant !== 'a' && longList && !document.body.dataset.list) {
  document.title = `Выбор туриста · Вариант ${variant.toUpperCase()}2`;
}
const root = document.querySelector('#checkout');
const dialog = document.querySelector('#dialog');

const escape = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const asset = (name, { ext = 'svg', alt = '', className = '' } = {}) =>
  `<img src="../assets/${name}.${ext}" alt="${alt}" class="${className}">`;

const people = [
  ['Zamoskvoretskii', 'Konstantin', 'Aleksandrovich', 'Муж.', '26.10.1991', '00 0000001', '27.05.2032', '35 лет · Муж. · 26 окт 1991'],
  ['Krasnoselskaia', 'Ekaterina', 'Konstantinovna', 'Жен.', '01.03.1999', '00 0000002', '09.03.2032', '27 лет · Жен. · 1 мар 1999'],
  ['Ivanov', 'Dmitry', 'Sergeevich', 'Муж.', '15.07.1995', '00 0000003', '20.07.2030'],
  ['Petrova', 'Maria', 'Aleksandrovna', 'Жен.', '22.11.1998', '00 0000004', '30.11.2031'],
  ['Sidorov', 'Alexey', 'Ivanovich', 'Муж.', '05.02.1990', '00 0000005', '10.02.2029'],
  ['Vasilieva', 'Elena', 'Borisovna', 'Жен.', '30.09.1993', '00 0000006', '15.10.2032'],
  ['Morozov', 'Andrey', 'Victorovich', 'Муж.', '12.12.1994', '00 0000007', '22.12.2031'],
  ['Kuznetsova', 'Anna', 'Sergeevna', 'Жен.', '17.03.1991', '00 0000008', '08.04.2033'],
  ['Fedorov', 'Nikolai', 'Petrovich', 'Муж.', '25.06.1988', '00 0000009', '01.07.2028'],
  ['Biryukova', 'Yulia', 'Dmitrievna', 'Жен.', '09.01.1996', '00 0000010', '18.01.2034'],
];

const russianNames = {
  Zamoskvoretskii: 'Замоскворецкий Константин Александрович',
  Krasnoselskaia: 'Красносельская Екатерина Константиновна',
  Ivanov: 'Иванов Дмитрий Сергеевич',
  Petrova: 'Петрова Мария Александровна',
  Sidorov: 'Сидоров Алексей Иванович',
  Vasilieva: 'Васильева Елена Борисовна',
  Morozov: 'Морозов Андрей Викторович',
  Kuznetsova: 'Кузнецова Анна Сергеевна',
  Fedorov: 'Фёдоров Николай Петрович',
  Biryukova: 'Бирюкова Юлия Дмитриевна',
};

const cardRussianNames = {
  Sidorov: 'Сидоров Иван Петрович',
  Kozlov: 'Козлов Дмитрий Игоревич',
  Volkova: 'Волкова Ольга Ивановна',
  Romanova: 'Романова Анастасия Павловна',
  Jukova: 'Жукова Елена Олеговна',
  Mikhailov: 'Михайлов Артём Олегович',
  Nikolaeva: 'Николаева Татьяна Павловна',
  Grigoriev: 'Григорьев Сергей Иванович',
  Harlamov: 'Харламов Андрей Петрович',
  Egorov: 'Егоров Владимир Иванович',
};

const cardRoster = [
  ...people.slice(0, 4),
  ['Sidorov', 'Ivan', 'Petrovich', 'Муж.', '15.03.1990'],
  ['Kozlov', 'Dmitry', 'Igorevich', 'Муж.', '30.01.1988'],
  ['Volkova', 'Olga', 'Ivanovna', 'Жен.', '25.12.1992'],
  ['Romanova', 'Anastasia', 'Pavlovna', 'Жен.', '08.07.1995'],
  ['Jukova', 'Elena', 'Olegovna', 'Жен.', '11.08.1996'],
  ['Mikhailov', 'Artem', 'Olegovich', 'Муж.', '17.06.1997'],
  ['Nikolaeva', 'Tatiana', 'Pavlovna', 'Жен.', '05.09.1985'],
  ['Grigoriev', 'Sergey', 'Ivanovich', 'Муж.', '29.11.1991'],
  ['Harlamov', 'Andrey', 'Petrovich', 'Муж.', '21.10.1989'],
  ['Egorov', 'Vladimir', 'Ivanovich', 'Муж.', '11.05.1989'],
  ...people.slice(7),
];

const roster = variant === 'c' ? cardRoster : people;
const limit = longList && variant !== 'a' ? roster.length : variant === 'c' ? 4 : 2;
let documents = roster.slice(0, limit).map((person, id) => {
  const [last, first, middle, gender, birth, passport = `00 ${String(id + 101).padStart(7, '0')}`, expires = '01.12.2035', details] = person;
  return { id, last, first, middle, gender, birth, passport, expires, details };
});

const emptyTourist = () => ({ last: '', first: '', gender: '', birth: '', country: 'Россия', passport: '', expires: '' });
const tourists = [emptyTourist(), emptyTourist()];
const buyer = { name: 'Константин Константинопольский', phone: '+7 (999) 123-4567', email: 'konstantin@example.com' };
const buyerLabels = { name: 'Имя и фамилия', phone: 'Телефон', email: 'Эл. почта' };
const fullName = person => [person.last, person.first, person.middle].join(' ');
const fieldDefinitions = [
  ['last', 'Фамилия (англ.)', 'Фамилия (англ.)'],
  ['first', 'Имя (англ.)', 'Имя (англ.)'],
  ['gender', 'Пол', 'Пол', ['Муж.', 'Жен.']],
  ['birth', 'Дата рождения', 'ДД.ММ.ГГГГ'],
  ['country', 'Гражданство', '', ['Россия', 'Беларусь', 'Казахстан', 'Узбекистан']],
  ['passport', 'Номер документа', '00 0000000'],
  ['expires', 'Истекает', 'ДД.ММ.ГГГГ'],
];

let openPicker = null;
let dialogState = null;
let dialogReturnFocus = null;

function header() {
  const links = [
    ['imgMessenger', 'Напишите нам'], ['imgService', 'Сервисы'],
    ['imgHeart', 'Мой список', '<span class="badge">3</span>'], ['imgHelp', 'Помощь'],
  ];
  return `<header class="header">
    <div class="wrap header-inner">
      <div class="header-logo">${asset('imgLogoEngOneLineFull', { alt: 'Level.Travel' })}</div>
      <div class="header-search">
        <div class="header-tabs"><span>Туры</span><span>Отели</span></div>
        <div class="search-summary">${asset('imgSearch')} <span>Лара</span><span>12 ноября – 19 ноября</span><span>2 человека</span></div>
      </div>
      <div class="header-links">
        ${links.map(([image, label, badge = '']) => `<div class="header-item"><div class="header-icon">${asset(image)}${badge}</div>${label}</div>`).join('')}
        <div class="header-item"><div class="header-icon"><b>876</b>${asset('imgCashback')}</div>Кешбэк</div>
        <div class="avatar">${asset('imgSeagull')}</div>
      </div>
    </div>
  </header>`;
}

function flightDate(day, bag) {
  return `<div class="flight-date">${day} ноя
    <span class="luggage">${asset('imgCabin')}<span>5</span></span>
    <span class="luggage">${asset('imgLuggage')}<span>${bag}</span></span>
  </div>`;
}

function sidebar() {
  const divider = asset('imgLine', { className: 'summary-line' });
  return `<aside aria-label="Детали заказа">
    <section class="summary">
      <div class="summary-section">
        <div class="inline">Проверка цены через ${asset('imgClock')} 19:45</div>
        <h2>136 264 ₽</h2>
        <div class="between"><span>Цена тура</span><strong>118 276 ₽</strong></div>
        <div class="between"><span>Доплата и сборы</span><strong>17 988 ₽</strong></div>
      </div>
      ${divider}
      <div class="summary-section">
        <div class="hotel-info">
          <div><strong class="inline">Grand Park Lara Hotel, 5${asset('imgHotelRating')}</strong><p>12 ноя – 19 ноя, 2<br>взрослых</p></div>
          ${asset('imgImage', { ext: 'png', alt: 'Grand Park Lara Hotel', className: 'hotel-thumb' })}
        </div>
        <p>Лара, Турция</p>
        <p><span class="accent">Фото и описание номера</span> · Ультра всё включено</p>
      </div>
      ${divider}
      <div class="summary-section">
        <div class="summary-icon-row accent">${asset('imgTransfer')}<span>Доступен платный<br>трансфер</span>${asset('imgQuestion')}</div>
        <div class="summary-icon-row">${asset('imgInsurance')} Страховка включена ${asset('imgQuestion')}</div>
      </div>
      ${divider}
      <div class="summary-section">
        <div>Блочные рейсы, эконом туда<br><span class="inline">и обратно ${asset('imgQuestion')}</span></div>
        <div class="flight-times">
          <div><strong>02:05-07:00</strong>${flightDate(12, 20)}</div>
          <div><strong>19:55-00:30</strong>${flightDate(19, 20)}</div>
        </div>
      </div>
      ${divider}
      <div class="summary-section">
        <span class="muted">Покупатель</span>
        <p data-buyer-display="name">${escape(buyer.name)}</p>
        <p data-buyer-display="phone">${escape(buyer.phone)}</p>
        <p data-buyer-display="email">${escape(buyer.email)}</p>
      </div>
    </section>
    <section class="steps" aria-label="Шаги оформления">
      <p>Выберите перелёт</p>
      <p aria-current="step">Ввод данных о туристах</p>
      <p class="muted">Выбор способа оплаты и дополнительных услуг</p>
      ${asset('imgLine6', { className: 'summary-line' })}
      <p class="muted">Оплата онлайн картой или в рассрочку<small>После оплаты бронирование начнется автоматически. Документы будут доступны в электронном виде на странице заказа</small></p>
    </section>
  </aside>`;
}

function footer() {
  const columns = [
    ['Компания', 'О нас', 'Карьера в Level.Travel', 'Отзывы о нас', 'Пресса', 'Контакты', 'Ко-промо с Level.Travel'],
    ['Инструменты', 'Календарь низких цен', 'Подарочные сертификаты', 'Оформить тур в рассрочку', 'Партнерская программа', 'Журнал о путешествиях'],
    ['Помощь', 'Как забронировать тур?', 'Правила въезда и визы', 'Ответы на вопросы', 'Акции'],
  ];
  return `<footer class="footer"><div class="footer-inner">
    <div class="footer-column footer-app">
      <h3>Приложение Левел.Тревел</h3>
      <div class="qr">${asset('imgQrCode', { ext: 'png', alt: 'QR-код приложения' })}</div>
      <div class="footer-icons">${['imgAppStore', 'imgGooglePlay', 'imgRuStore', 'imgHuawei'].map(name => asset(name)).join('')}</div>
      <h3>Будьте с нами</h3>
      <div class="footer-icons">${['imgItem', 'imgItem1', 'imgItem2'].map(name => asset(name)).join('')}</div>
    </div>
    ${columns.map(([title, ...items]) => `<div class="footer-column"><h3>${title}</h3>${items.map(item => `<p>${item}</p>`).join('')}</div>`).join('')}
    <div class="footer-column">
      <p>Правовая информация</p>
      <p>Политика обработки персональных данных ООО «Левел Тревел»</p>
      <p>Пользовательское соглашение</p>
      <p>Правообладатель ПО: ООО «Левел Тревел» (2011 - 2026)</p>
    </div>
  </div></footer>`;
}

function buyerSection() {
  return `<section class="buyer-section">
    <h2>Проверьте данные о покупателе</h2>
    <div class="buyer">
      ${Object.entries(buyerLabels).map(([key, label]) => `<dl><dt>${label}</dt><dd data-buyer-display="${key}">${escape(buyer[key])}</dd></dl>`).join('')}
      <button type="button" class="button" data-action="buyer">Изменить</button>
    </div>
  </section>`;
}

function field(index, [name, label, placeholder, options]) {
  const value = tourists[index][name];
  const id = `tourist-${index}-${name}`;
  const suggestions = !options && (suggestAllFields || variant === 'a' && name === 'last');
  const suggestionId = variant === 'a' ? `suggestions-${index}` : `${id}-suggestions`;
  const props = `id="${id}" data-field="${name}" class="control" required`;
  const input = options
    ? `<div class="select-wrap"><select ${props}>
        ${placeholder ? `<option value="">${placeholder}</option>` : ''}
        ${options.map(option => `<option ${value === option ? 'selected' : ''}>${option}</option>`).join('')}
      </select>${asset('imgChevron')}</div>`
    : `<input ${props} value="${escape(value)}" placeholder="${placeholder}" autocomplete="off"
        ${['birth', 'expires', 'passport'].includes(name) ? 'inputmode="numeric"' : ''}
        ${suggestions ? `aria-expanded="false" aria-controls="${suggestionId}"` : ''}>`;
  return `<div class="field"><label for="${id}">${label}</label>${input}
    ${suggestions ? `<div id="${suggestionId}" class="options suggestions ${suggestAllFields ? 'field-suggestions' : ''}" hidden></div>` : ''}
  </div>`;
}

const documentKey = ({ passport, country = 'Россия' }) => `${country}:${passport.replace(/\s/g, '').toUpperCase()}`;
const isUsed = (index, person) => Boolean(tourists[1 - index].passport) && documentKey(tourists[1 - index]) === documentKey(person);
const matchesDocument = (index, person) => documentKey(tourists[index]) === documentKey(person);
const hasData = index => Object.entries(emptyTourist()).some(([key, value]) => tourists[index][key] !== value);

function deleteButton(person, image = 'bin', disabled = false) {
  return `<button type="button" class="icon-button" data-action="request-delete" data-doc="${person.id}"
    aria-label="Удалить документ ${escape(fullName(person))}" ${disabled ? 'disabled' : ''}>${asset(image)}</button>`;
}

function cardList(index) {
  const visible = documents.slice(0, 4);
  const selectedDocument = documents.find(person => matchesDocument(index, person));
  if (selectedDocument && !visible.includes(selectedDocument)) visible[3] = selectedDocument;
  return `<div class="card-picker ${longList ? 'card-picker-inline' : ''}"><div class="cards">
    ${visible.map(person => {
      const used = isUsed(index, person);
      const selected = matchesDocument(index, person);
      const restriction = longList ? `tabindex="0" role="group" data-used-tooltip aria-describedby="used-by-tourist-${1 - index}"` : 'title="Уже выбран для другого туриста"';
      return `<div class="document-card ${used ? 'is-used' : ''}" aria-current="${selected}" ${used ? restriction : ''}>
        <button type="button" class="option-choice" data-action="apply" data-doc="${person.id}" ${longList ? `aria-pressed="${selected}"` : ''} ${used ? 'disabled' : ''}>
          <strong>${person.first} ${person.last}</strong><small>${person.birth}</small>
        </button>
        ${deleteButton(person, selected ? 'bin-selected' : 'bin', used)}
      </div>`;
    }).join('')}
    ${longList ? '<button type="button" class="button show-all-tourists" data-action="choose" aria-haspopup="dialog">Показать всех</button>' : ''}
  </div></div>`;
}

function dropdown(index) {
  const selected = documents.find(person => matchesDocument(index, person));
  return `<div class="picker">
    <button type="button" class="control" data-action="dropdown" aria-expanded="false" aria-controls="dropdown-${index}">
      <span>${selected ? escape(fullName(selected)) : 'Выбрать туриста'}</span>${asset('imgChevron')}
    </button>
    <div id="dropdown-${index}" class="options" hidden></div>
  </div>`;
}

function touristPanel(index) {
  const filled = hasData(index);
  const title = variant === 'b' ? '1 номер<br>Взрослый · Загранпаспорт' : '1 номер · Взрослый · Загранпаспорт';
  return `<section class="tourist" aria-label="Турист ${index + 1}" data-index="${index}">
    <div class="tourist-header">
      <p class="tourist-title">${title}</p>
      <div class="tourist-actions">
        ${variant !== 'a' ? `<button type="button" class="button ${variant !== 'b' ? 'button-small' : ''}" data-action="clear" ${filled ? '' : 'disabled'}>Очистить форму</button>` : ''}
        ${variant === 'b' ? '<button type="button" class="button button-accent" data-action="choose" aria-haspopup="dialog">Выбрать туриста</button>' : ''}
      </div>
    </div>
    ${variant === 'c' && documents.length ? cardList(index) : ''}
    ${variant === 'd' && documents.length ? dropdown(index) : ''}
    <div class="fields">${fieldDefinitions.map(definition => field(index, definition)).join('')}</div>
  </section>`;
}

root.innerHTML = `${header()}
  <div class="wrap">
    <div class="page-title"><h1>Заполните данные туристов</h1>
      <button type="button" class="order-number" data-action="favorite" aria-pressed="false">№ 370609748 ${asset('imgHeart1')}</button>
    </div>
    <div class="layout">
      ${sidebar()}
      <main class="checkout-main">
        ${buyerSection()}
        <form class="room" id="tourists-form">
          <div class="room-copy">
            <h2>Стандартный номер · 22 м²</h2>
            <p>2 взрослых · Standard room</p>
            <p>Заполняйте данные туристов строго по паспорту. За исправление ошибки в готовых документах туроператор может запросить доплату</p>
          </div>
          <div id="tourist-forms">${touristPanel(0)}${touristPanel(1)}</div>
        </form>
        <section class="continue">
          <h2>Перейти к дополнительным услугам и способам оплаты</h2>
          <button type="submit" form="tourists-form" class="button button-primary" disabled>Дальше</button>
        </section>
      </main>
    </div>
  </div>
  ${footer()}`;

const form = document.querySelector('#tourists-form');
const forms = document.querySelector('#tourist-forms');
const next = document.querySelector('.continue button');
const panel = index => forms.querySelector(`[data-index="${index}"]`);
const triggerFor = (index, action) => panel(index)?.querySelector(`[data-action="${action}"]`);
const lastNameField = index => panel(index)?.querySelector('[data-field="last"]');

function fitCardRows() {
  for (const row of forms.querySelectorAll('.card-picker-inline .cards')) {
    const cards = [...row.querySelectorAll('.document-card')];
    const showAllButton = row.querySelector('.show-all-tourists');
    const focused = document.activeElement;
    for (const card of cards) card.hidden = false;
    const gap = parseFloat(getComputedStyle(row).columnGap);
    const widths = cards.map(card => card.getBoundingClientRect().width + gap);
    const available = row.getBoundingClientRect().width;
    let occupied = showAllButton.getBoundingClientRect().width;
    for (const [index, card] of cards.entries()) {
      occupied += widths[index];
      card.hidden = occupied > available;
      if (card.hidden && card.contains(focused)) showAllButton.focus({ preventScroll: true });
    }
  }
}

if (variant === 'c' && longList) {
  root.insertAdjacentHTML('beforeend', `
    <span class="used-card-tooltip" id="used-by-tourist-0" role="tooltip" hidden>Уже выбран как первый турист</span>
    <span class="used-card-tooltip" id="used-by-tourist-1" role="tooltip" hidden>Уже выбран как второй турист</span>`);
  fitCardRows();
  new ResizeObserver(fitCardRows).observe(forms);
  document.fonts.ready.then(fitCardRows);
  forms.addEventListener('pointerenter', showUsedCardTooltip, true);
  forms.addEventListener('focusin', showUsedCardTooltip);
  forms.addEventListener('pointerleave', hideUsedCardTooltipOnExit, true);
  forms.addEventListener('focusout', hideUsedCardTooltipOnExit);
  window.addEventListener('scroll', hideUsedCardTooltips, true);
  window.addEventListener('resize', hideUsedCardTooltips);
}

function showUsedCardTooltip(event) {
  const card = event.target;
  if (!card.matches('[data-used-tooltip]')) return;
  hideUsedCardTooltips();
  const tooltip = document.getElementById(card.getAttribute('aria-describedby'));
  const bounds = card.getBoundingClientRect();
  tooltip.hidden = false;
  const { width, height } = tooltip.getBoundingClientRect();
  tooltip.style.left = `${Math.max(8, Math.min(bounds.left, document.documentElement.clientWidth - width - 8))}px`;
  tooltip.style.top = `${bounds.top >= height + 8 ? bounds.top - height - 6 : bounds.bottom + 6}px`;
}

function hideUsedCardTooltipOnExit(event) {
  if (event.target.matches('[data-used-tooltip]')) hideUsedCardTooltips();
}

function hideUsedCardTooltips() {
  root.querySelectorAll('.used-card-tooltip:not([hidden])').forEach(tooltip => { tooltip.hidden = true; });
}

function refreshPanels() {
  closeOptions();
  hideUsedCardTooltips();
  forms.innerHTML = touristPanel(0) + touristPanel(1);
  fitCardRows();
  updateNext();
}

function updateNext() {
  const passport = panel(1).querySelector('[data-field="passport"]');
  const duplicate = tourists[0].passport.trim() && documentKey(tourists[0]) === documentKey(tourists[1]);
  passport.setCustomValidity(duplicate ? 'Этот документ уже указан у первого туриста' : '');
  next.disabled = [...form.elements].some(control => control.required && !control.value.trim());
}

const normalizeName = value => value.toLowerCase().replaceAll('ё', 'е');
const normalizeDocumentValue = value => value.toLowerCase().replace(/[\s./-]/g, '');
const russianName = person => (variant === 'c' ? cardRussianNames[person.last] : undefined) ?? russianNames[person.last] ?? '';

function matchesField(person, field, query) {
  if (field === 'last' || field === 'first') {
    const alias = russianName(person).split(' ')[field === 'last' ? 0 : 1];
    return normalizeName(`${person[field]} ${alias ?? ''}`).includes(normalizeName(query));
  }
  const term = normalizeDocumentValue(query);
  return term.length > 0 && normalizeDocumentValue(person[field]).includes(term);
}

function highlightMatch(value, query, normalize) {
  const term = normalize(query);
  const start = normalize(value).indexOf(term);
  if (!term || start === -1) return escape(value);
  const offsets = [];
  for (let index = 0; index < value.length; index++) {
    if (normalize(value[index])) offsets.push(index);
  }
  const from = offsets[start];
  const to = offsets[start + term.length - 1] + 1;
  return `${escape(value.slice(0, from))}<strong>${escape(value.slice(from, to))}</strong>${escape(value.slice(to))}`;
}

function suggestionCopy(person, field, query, description) {
  const alias = russianName(person);
  const parts = /[а-яё]/i.test(query) && alias
    ? alias.split(' ')
    : [person.last, person.first, person.middle];
  const name = parts.map((part, index) => {
    if (['last', 'first'][index] === field) return highlightMatch(part, query, normalizeName);
    return escape(part);
  }).join(' ');
  const details = field === 'last' || field === 'first'
    ? escape(description)
    : highlightMatch(description, query, normalizeDocumentValue);
  return `<span>${name}</span><small>${details}</small>`;
}

function optionRows(index, query = '', field = '') {
  const normalized = query.trim().toLowerCase();
  const fieldSuggestions = suggestAllFields && Boolean(field);
  const dropdownSearch = variant === 'd' && longList;
  const terms = normalized.replaceAll('ё', 'е').split(/\s+/);
  const matches = documents.filter(person => {
    if (fieldSuggestions) return normalized.length > 0 && !isUsed(index, person) && matchesField(person, field, normalized);
    const text = `${fullName(person)} ${person.first} ${person.last} ${person.birth}`.toLowerCase();
    if (dropdownSearch) {
      const searchable = `${text} ${russianNames[person.last] ?? ''}`.toLowerCase().replaceAll('ё', 'е');
      return terms.every(term => searchable.includes(term));
    }
    return !isUsed(index, person) && text.includes(normalized);
  });
  return matches.length ? matches.map(person => {
    const used = isUsed(index, person);
    const label = variant === 'a' ? `${person.first} ${person.last}`.toUpperCase() : fullName(person);
    const description = variant === 'a'
      ? `${person.details} · ${person.id === 1 ? person.passport.replace(/\s/g, '') : person.passport}`
      : field === 'passport' || field === 'expires' ? person[field] : person.birth;
    return `<div class="option ${used ? 'is-used' : ''}" ${used ? 'title="Уже выбран для другого туриста"' : ''}>
      <button type="button" class="option-choice" data-action="apply" data-doc="${person.id}" ${used ? 'disabled' : ''}>
        ${fieldSuggestions ? suggestionCopy(person, field, normalized, description) : `<strong>${escape(label)}</strong><small>${escape(description)}</small>`}
      </button>
      ${fieldSuggestions ? '' : deleteButton(person, variant === 'a' ? 'imgBin' : 'bin', used)}
    </div>`;
  }).join('') : '<p class="empty">Туристы не найдены</p>';
}

function openOptions(index, anchor) {
  if (openPicker?.anchor === anchor) return;
  closeOptions();
  const layer = document.getElementById(anchor.getAttribute('aria-controls'));
  const field = anchor.dataset.field ?? '';
  const dropdown = variant === 'd' && !field;
  const search = dropdown && longList
    ? `<label class="option-search">${asset('imgSearch1')}<input type="search" placeholder="Найти туриста" aria-label="Найти туриста" autocomplete="off"></label>` : '';
  layer.innerHTML = `${search}<div class="option-scroll">${optionRows(index, field ? anchor.value : '', field)}</div>`;
  layer.hidden = false;
  anchor.setAttribute('aria-expanded', 'true');
  if (dropdown) anchor.querySelector('img').src = '../assets/chevron-up.svg';
  openPicker = { index, anchor, layer };
  if (field && !layer.querySelector('.option')) closeOptions();
}

function closeOptions(restoreFocus = false) {
  if (!openPicker) return;
  const { anchor, layer } = openPicker;
  openPicker = null;
  anchor.setAttribute('aria-expanded', 'false');
  if (variant === 'd' && !anchor.dataset.field) anchor.querySelector('img').src = '../assets/imgChevron.svg';
  layer.hidden = true;
  if (restoreFocus && document.activeElement !== anchor) {
    if (variant === 'a') anchor.dataset.suppressSuggestions = 'true';
    anchor.focus({ preventScroll: true });
    delete anchor.dataset.suppressSuggestions;
  }
}

function applyDocument(index, person, clearSelected = false) {
  if (!person || isUsed(index, person)) return;
  const { last, first, gender, birth, passport, expires } = person;
  tourists[index] = clearSelected && matchesDocument(index, person)
    ? emptyTourist()
    : { last: last.toUpperCase(), first: first.toUpperCase(), gender, birth, country: 'Россия', passport, expires };
  refreshPanels();
  const target = variant === 'c' ? panel(index).querySelector(`[data-action="apply"][data-doc="${person.id}"]`)
    : variant === 'd' ? triggerFor(index, 'dropdown') : panel(index).querySelector('[data-field="first"]');
  const focusTarget = target?.closest('[hidden]') ? triggerFor(index, 'choose') : target;
  focusTarget?.focus({ preventScroll: true });
}

function dialogHead(title, description = '') {
  return `<header class="dialog-head"><h2 id="dialog-title" tabindex="-1">${title}</h2>
    ${description ? `<p class="muted">${description}</p>` : ''}
    <button type="button" class="icon-button dialog-close" data-action="close-dialog" aria-label="Закрыть">${asset('imgXMark')}</button>
  </header>`;
}

function dialogActions(content, hidden = false) {
  return `<div class="dialog-actions ${hidden ? 'is-unselected' : ''}">${content}</div>`;
}

function drawDialog() {
  const { type, index, person, selected } = dialogState;
  dialog.toggleAttribute('data-long-list', type === 'choose' && longList);
  if (type === 'choose') {
    const choices = documents.filter(document => !isUsed(index, document));
    dialog.innerHTML = dialogHead('Выберите документ', 'Взрослый · Загранпаспорт') +
      `<div class="dialog-documents">${choices.length ? choices.map(item => `<label class="dialog-doc">
        <input type="radio" name="document" value="${item.id}" ${selected === item.id ? 'checked' : ''}>
        <div><strong>${escape(fullName(item))}</strong><p class="muted">Дата рождения: ${item.birth}</p>
        <p class="muted">Номер загранпаспорта: ${item.passport.replace(/^(\d{2})\s+/, '$1 ').replace(/(\d{2}) (\d{5})$/, '$1$2')}</p>
        <p class="muted">Истекает: ${item.expires}</p></div>
      </label>`).join('') : '<p class="muted">Нет доступных сохранённых документов</p>'}</div>` +
      dialogActions(`<button type="button" class="button button-primary" data-action="confirm-choice" ${selected === undefined ? 'hidden' : ''}>Выбрать документ</button>
      <button type="button" class="button" data-action="request-delete" ${selected === undefined ? 'hidden' : ''}>Удалить документ</button>`, selected === undefined);
  } else if (type === 'delete') {
    dialog.innerHTML = dialogHead('Удаление документа', `Вы действительно хотите удалить документ туриста ${escape(fullName(person))}, номер загранпаспорта: ${person.passport}?`) +
      dialogActions('<button type="button" class="button button-primary" data-action="delete">Удалить</button><button type="button" class="button" data-action="cancel-delete">Отмена</button>');
  } else if (type === 'buyer') {
    dialog.innerHTML = dialogHead('Данные о покупателе') + `<form id="buyer-form">
      <div class="buyer-fields">${Object.entries(buyerLabels).map(([key, label]) => `<div class="field">
        <label for="buyer-${key}">${label}</label><input id="buyer-${key}" name="${key}" type="${key === 'email' ? 'email' : key === 'phone' ? 'tel' : 'text'}" class="control" value="${escape(buyer[key])}" required>
      </div>`).join('')}</div>
      ${dialogActions('<button type="submit" class="button button-primary">Сохранить</button><button type="button" class="button" data-action="close-dialog">Отмена</button>')}
    </form>`;
  } else {
    dialog.innerHTML = dialogHead('Данные туристов заполнены', 'Можно перейти к дополнительным услугам и способам оплаты.') +
      dialogActions('<button type="button" class="button" data-action="close-dialog">Вернуться к данным</button>');
  }
}

function showDialog(state, trigger = document.activeElement) {
  if (!dialog.open) dialogReturnFocus = trigger;
  dialogState = state;
  drawDialog();
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('#dialog-title').focus();
}

function cancelDelete() {
  if (dialogState?.previous) showDialog(dialogState.previous);
  else dialog.close();
}

dialog.addEventListener('cancel', event => {
  if (dialogState?.previous) {
    event.preventDefault();
    cancelDelete();
  }
});

dialog.addEventListener('close', () => {
  if (dialog.open) return;
  if (dialogReturnFocus?.isConnected && !dialogReturnFocus.closest('[hidden]')) {
    if (variant === 'a' && dialogReturnFocus.matches('[data-field="last"]')) {
      dialogReturnFocus.dataset.suppressSuggestions = 'true';
      dialogReturnFocus.focus({ preventScroll: true });
      delete dialogReturnFocus.dataset.suppressSuggestions;
    } else {
      dialogReturnFocus.focus({ preventScroll: true });
    }
  }
  dialogState = null;
  dialogReturnFocus = null;
});

dialog.addEventListener('change', event => {
  if (event.target.name !== 'document') return;
  dialogState.selected = Number(event.target.value);
  const actions = dialog.querySelector('.dialog-actions');
  actions.classList.remove('is-unselected');
  actions.querySelectorAll('button').forEach(button => { button.hidden = false; });
});

dialog.addEventListener('submit', event => {
  if (event.target.id !== 'buyer-form') return;
  event.preventDefault();
  Object.assign(buyer, Object.fromEntries(new FormData(event.target)));
  document.querySelectorAll('[data-buyer-display]').forEach(node => {
    node.textContent = buyer[node.dataset.buyerDisplay];
  });
  dialog.close();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  showDialog({ type: 'complete' }, next);
});

forms.addEventListener('input', event => {
  const input = event.target;
  const index = Number(input.closest('.tourist').dataset.index);
  if (input.matches('[type="search"]')) {
    openPicker.layer.querySelector('.option-scroll').innerHTML = optionRows(index, input.value);
    return;
  }
  if (!input.dataset.field) return;
  tourists[index][input.dataset.field] = input.value;
  const clear = triggerFor(index, 'clear');
  if (clear) clear.disabled = !hasData(index);
  updateNext();
  if (input.matches('input[data-field][aria-controls]')) {
    if (openPicker?.anchor === input) {
      openPicker.layer.querySelector('.option-scroll').innerHTML = optionRows(index, input.value, input.dataset.field);
      if (!openPicker.layer.querySelector('.option')) closeOptions();
    } else openOptions(index, input);
  }
  if (input.dataset.field === 'passport' || input.dataset.field === 'country') {
    hideUsedCardTooltips();
    for (const touristIndex of [0, 1]) {
      const cardPicker = panel(touristIndex).querySelector('.card-picker');
      if (cardPicker) cardPicker.outerHTML = cardList(touristIndex);
    }
    fitCardRows();
    const dropdownPicker = panel(index).querySelector('.picker');
    if (dropdownPicker) dropdownPicker.outerHTML = dropdown(index);
  }
});

forms.addEventListener('focusin', event => {
  const input = event.target;
  if (variant === 'a' && input.dataset.field === 'last' && !input.dataset.suppressSuggestions) {
    openOptions(Number(input.closest('.tourist').dataset.index), input);
  } else if (openPicker && !openPicker.layer.contains(input) && openPicker.anchor !== input) {
    closeOptions();
  }
});

document.addEventListener('keydown', event => {
  if (dialog.open) return;
  if (!openPicker && event.key === 'ArrowDown' && event.target.matches('[data-action="dropdown"]')) {
    openOptions(Number(event.target.closest('.tourist').dataset.index), event.target);
  }
  if (!openPicker) return;
  const { anchor, layer } = openPicker;
  if (event.key === 'Escape') {
    event.preventDefault();
    closeOptions(true);
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const choices = [...layer.querySelectorAll('.option-choice:not(:disabled)')];
    const current = choices.indexOf(document.activeElement);
    const nextIndex = event.key === 'ArrowDown' ? current + 1 : current === -1 ? choices.length - 1 : current - 1;
    if (choices[nextIndex]) {
      event.preventDefault();
      choices[nextIndex].focus();
    } else if (event.key === 'ArrowUp' && current === 0) {
      event.preventDefault();
      (layer.querySelector('input') || anchor).focus();
    }
  }
});

document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  const container = event.target.closest('.tourist');
  const index = container ? Number(container.dataset.index) : dialogState?.index;
  const action = button?.dataset.action;
  if (openPicker && !openPicker.layer.contains(event.target) && openPicker.anchor !== event.target &&
      !openPicker.anchor.contains(event.target)) closeOptions();

  switch (action) {
    case 'dropdown':
      if (openPicker?.anchor === button) closeOptions();
      else {
        openOptions(index, button);
        openPicker?.layer.querySelector('input')?.focus();
      }
      break;
    case 'choose': {
      const selected = documents.find(person => matchesDocument(index, person))?.id;
      showDialog({ type: 'choose', index, selected }, button);
      break;
    }
    case 'apply':
      applyDocument(index, documents.find(person => person.id === Number(button.dataset.doc)), variant === 'c' && longList && Boolean(button.closest('.document-card')));
      break;
    case 'clear':
      tourists[index] = emptyTourist();
      refreshPanels();
      (triggerFor(index, 'choose') || triggerFor(index, 'dropdown') || lastNameField(index)).focus({ preventScroll: true });
      break;
    case 'confirm-choice': {
      const person = documents.find(document => document.id === dialogState.selected);
      dialog.close();
      dialogReturnFocus = null;
      applyDocument(index, person);
      break;
    }
    case 'request-delete': {
      const person = documents.find(document => document.id === Number(button.dataset.doc ?? dialogState?.selected));
      if (!person) break;
      const previous = dialogState?.type === 'choose' ? dialogState : null;
      const trigger = previous ? dialogReturnFocus : openPicker?.anchor || button;
      closeOptions();
      showDialog({ type: 'delete', index, person, previous }, trigger);
      break;
    }
    case 'delete': {
      const { person, previous } = dialogState;
      documents = documents.filter(document => document.id !== person.id);
      refreshPanels();
      if (previous) showDialog({ ...previous, selected: undefined });
      else {
        dialog.close();
        dialogReturnFocus = null;
        const target = triggerFor(index, 'dropdown') || lastNameField(index);
        target.dataset.suppressSuggestions = 'true';
        target.focus();
        delete target.dataset.suppressSuggestions;
      }
      break;
    }
    case 'cancel-delete':
      cancelDelete();
      break;
    case 'close-dialog':
      if (dialogState?.type === 'delete') cancelDelete();
      else dialog.close();
      break;
    case 'buyer':
      showDialog({ type: 'buyer' }, button);
      break;
    case 'favorite':
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') === 'false');
      break;
    default:
      if (variant === 'a' && event.target.matches('[data-field="last"]') && !openPicker) {
        openOptions(Number(container.dataset.index), event.target);
      }
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) {
          if (dialogState?.type === 'delete') cancelDelete();
          else dialog.close();
        }
      }
  }
});
