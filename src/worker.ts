export default {
  fetch() {
    return new Response(`performance.mark: ${typeof performance.mark}\n`);
  },
};
