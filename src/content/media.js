import manifest from './media.json';
const files = import.meta.glob('../assets/*.webp', { eager: true, query: '?url', import: 'default' });

const urlFor = name => files['../assets/' + name];
export function getMedia(path) {
  const name = path.split('/').at(-1);
  const { width, height, variants } = manifest[name];
  return {
    src: urlFor(name),
    width,
    height,
    srcSet: variants.map(([file, size]) => urlFor(file) + ' ' + size + 'w').join(', '),
  };
}
