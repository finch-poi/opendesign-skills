const paletteOrder = ['white', 'black', 'huaweired', 'brand','grey', 'red', 'orange', 'yellow','lime', 'green', 'cyan', 'blue', 'deepblue',  'purple', 'pink', 'rosyred'];
const colorOrder = ['base', 'main', 'auxiliary', 'info','link','control',  'fill',  'primary', 'success', 'warning', 'danger', 'mask', 'shadow', ];
const fontOrder = ['font_size', 'line_height', 'font_weight', 'font_family'];
const sizeOrder = ['control_size', 'icon_size', 'icon_size_control','radius', 'radius_control'];
const animationOrder = ['duration', 'easing'];
export function normalizeTokens(tokens: any) {
  const rlt: any = {};

  Object.keys(tokens).forEach((key) => {
    const item = tokens[key];
    if (key === 'palette') {
    } else {
      if (!rlt[item.type]) {
        rlt[item.type] = {
          name: item.typeName,
          type: item.type,
          value: []
        };
      }
      rlt[item.type].value.push({
        catg: key,
        ...item
      });
    }
  });

  rlt.palette.value.sort(
    (a:any, b:any) => paletteOrder.indexOf(a.catg) - paletteOrder.indexOf(b.catg)
  )
  rlt.color.value.sort(
    (a: any, b: any) => colorOrder.indexOf(a.catg) - colorOrder.indexOf(b.catg)
  )
  rlt.font.value.sort(
    (a: any, b: any) => fontOrder.indexOf(a.catg) - fontOrder.indexOf(b.catg)
  );
  rlt.size.value.sort(
    (a: any, b: any) => sizeOrder.indexOf(a.catg) - sizeOrder.indexOf(b.catg)
  );
  rlt.animation.value.sort(
    (a: any, b: any) => animationOrder.indexOf(a.catg) - animationOrder.indexOf(b.catg)
  );

  const order = [
    'palette',
    'color',
    'shadow',
    'font',
    'size',
    'gap',
    'animation'
  ];
  return Object.keys(rlt)
    .sort((a, b) => order.indexOf(a) - order.indexOf(b))
    .map((key) => rlt[key]);
}

export function getVars(tokens: any, theme: string, prefix = '--o-') {
  const vars: Array<Record<string, string>> = [];

  Object.keys(tokens).forEach((key) => {
    const item = tokens[key];

    item.value.forEach((i: any) => {
      vars.push({
        [prefix + i.key]: i.value[theme]
      });
    });
  });
  return vars;
}
export function getVarsByType(
  tokens: any,
  theme: string,
  type: string,
  prefix = '--o-'
) {
  const vars: Array<Record<string, string>> = [];

  Object.keys(tokens).forEach((key) => {
    const item = tokens[key];
    if (item.type === type) {
      item.value.forEach((i: any) => {
        vars.push({
          [prefix + i.key]: i.value[theme]
        });
      });
    }
  });
  return vars;
}
