'use strict';
// Preserve the existing JavaScript navigation while giving header links valid
// destinations for refreshes, modifier-clicks, and copied URLs.
module.exports = function contentAudit(files) {
  for (const name of Object.keys(files)) {
    if (!name.endsWith('.html')) continue;
    let html = files[name];
    for (const [pattern, destination, action] of [
      [/href="(?:\/)?#products" onclick="event\.preventDefault\(\);biboShowProducts\(\)"/g, '/#collection', 'biboShowProducts'],
      [/href="#quiz" onclick="event\.preventDefault\(\);biboOpenQuiz\(\)"/g, '/koku-rehberi', 'biboOpenQuiz'],
      [/href="(?:#|\/)" onclick="event\.preventDefault\(\);biboShowHome\(\)"/g, '/', 'biboShowHome']
    ]) {
      html = html.replace(pattern, 'href="' + destination + '" onclick="if(!(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)){event.preventDefault();' + action + '()}"');
    }
    if (name === 'index.html') html = html.replace('<main>', '<main id="products">');
    files[name] = html;
  }
  return files;
};
