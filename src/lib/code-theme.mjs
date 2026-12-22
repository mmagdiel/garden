// Shiki theme. Same hex values as tokens.css: Shiki cannot read CSS variables.
// Ink background in both modes; every color is above 7:1 on it.
const c = {
  bg: '#14201B', text: '#FAF7F4', comment: '#C9BAA9', property: '#E2D8CD',
  keyword: '#FD9B79', string: '#5DD8A6', number: '#EFBA64', fn: '#57BFE0', type: '#FE94AE',
};
/** @type {import('shiki').ThemeRegistrationRaw} */
export const codeTheme = {
  name: 'mmagdiel-ink',
  type: 'dark',
  colors: { 'editor.background': c.bg, 'editor.foreground': c.text },
  settings: [
    { settings: { background: c.bg, foreground: c.text } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: c.comment, fontStyle: 'italic' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: c.comment } },
    { scope: ['keyword', 'storage', 'keyword.control', 'keyword.operator.new', 'keyword.operator.expression'], settings: { foreground: c.keyword } },
    { scope: ['string', 'string.quoted', 'punctuation.definition.string', 'markup.inserted'], settings: { foreground: c.string } },
    { scope: ['constant.numeric', 'constant.language', 'constant.other', 'support.constant'], settings: { foreground: c.number } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call entity.name.function'], settings: { foreground: c.fn } },
    { scope: ['entity.name.type', 'support.type', 'entity.name.class', 'support.class', 'entity.name.tag', 'markup.deleted'], settings: { foreground: c.type } },
    { scope: ['entity.other.attribute-name', 'support.type.property-name', 'variable.other.property', 'meta.object-literal.key'], settings: { foreground: c.property } },
    { scope: ['markup.heading', 'entity.name.section'], settings: { foreground: c.fn, fontStyle: 'bold' } },
  ],
};
