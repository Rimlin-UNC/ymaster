/**
 * Редакторские (edit) части блоков Ямастер. Чистый JS без сборки:
 * wp.blocks + wp.blockEditor + wp.components.
 */
(function () {
  var registerBlockType = wp.blocks.registerBlockType;
  var createElement = wp.element.createElement;
  var RichText = wp.blockEditor.RichText;
  var InspectorControls = wp.blockEditor.InspectorControls;
  var PanelBody = wp.components.PanelBody;
  var TextControl = wp.components.TextControl;

  function settingsPanel(attributes, setAttributes, fields) {
    var controls = fields.map(function (field) {
      return createElement(TextControl, {
        key: field.key,
        label: field.label,
        value: attributes[field.key] || '',
        onChange: function (value) {
          var patch = {};
          patch[field.key] = value;
          setAttributes(patch);
        },
      });
    });
    return createElement(InspectorControls, null, createElement(PanelBody, { title: 'Настройки блока' }, controls));
  }

  registerBlockType('ymaster/calculator', {
    title: 'Калькулятор стоимости',
    icon: 'calculator',
    category: 'ymaster',
    description: 'Интерактивный калькулятор: площадь + комплектация = ориентировочная цена.',
    keywords: ['калькулятор', 'цена', 'смета', 'стоимость'],
    attributes: {
      heading: { type: 'string', default: 'Рассчитайте стоимость дома' },
      text: { type: 'string', default: 'Укажите площадь и комплектацию — покажем ориентировочную стоимость. Точную смету подготовит менеджер.' },
      buttonText: { type: 'string', default: 'Открыть полный калькулятор' },
      buttonUrl: { type: 'string', default: '/kalkulyator/' },
    },
    edit: function (props) {
      var attributes = props.attributes;
      var setAttributes = props.setAttributes;
      return createElement(
        'div',
        { className: 'ym-calculator ym-block-preview' },
        settingsPanel(attributes, setAttributes, [
          { key: 'buttonText', label: 'Текст кнопки' },
          { key: 'buttonUrl', label: 'Ссылка кнопки (адрес страницы)' },
        ]),
        createElement(RichText, {
          tagName: 'h2',
          value: attributes.heading,
          onChange: function (value) { setAttributes({ heading: value }); },
          placeholder: 'Заголовок калькулятора',
        }),
        createElement(RichText, {
          tagName: 'p',
          value: attributes.text,
          onChange: function (value) { setAttributes({ text: value }); },
          placeholder: 'Описание под заголовком',
        }),
        createElement('p', { className: 'ym-block-note' }, 'На сайте здесь работает форма расчёта: площадь, комплектация и итоговая цена.')
      );
    },
    save: function () { return null; },
  });

  registerBlockType('ymaster/contact-form', {
    title: 'Форма заявки',
    icon: 'email',
    category: 'ymaster',
    description: 'Форма обратной связи Ямастер (имя, телефон, сообщение, согласие).',
    keywords: ['форма', 'заявка', 'контакты', 'обратная связь'],
    attributes: {
      heading: { type: 'string', default: 'Оставьте заявку' },
      text: { type: 'string', default: 'Заполните форму — перезвоним и ответим на вопросы о проекте, сроках и комплектации.' },
    },
    edit: function (props) {
      var attributes = props.attributes;
      var setAttributes = props.setAttributes;
      return createElement(
        'div',
        { className: 'ym-contact-block ym-block-preview' },
        createElement(RichText, {
          tagName: 'h2',
          value: attributes.heading,
          onChange: function (value) { setAttributes({ heading: value }); },
          placeholder: 'Заголовок формы',
        }),
        createElement(RichText, {
          tagName: 'p',
          value: attributes.text,
          onChange: function (value) { setAttributes({ text: value }); },
          placeholder: 'Описание под заголовком',
        }),
        createElement('p', { className: 'ym-block-note' }, 'На сайте здесь работает форма заявки (имя, телефон, сообщение).')
      );
    },
    save: function () { return null; },
  });
})();
