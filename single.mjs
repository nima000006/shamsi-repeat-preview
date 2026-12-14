import {readFile,writeFile} from 'node:fs/promises'
let html=await readFile('dist/index.html','utf8')
for (const match of [...html.matchAll(/<script[^>]+src="([^"]+)"[^>]*><\/script>|<link[^>]+href="([^"]+)"[^>]*>/g)]) {
  const body=await readFile('dist'+(match[1]??match[2]),'utf8')
  html=html.replace(match[0],()=>match[1] ? '<script type="module">'+body.replace(/<\/script/gi,'<\\/script')+'</script>' : '<style>'+body+'</style>')
}
await writeFile('dist/Shamsi-Repeat-Preview.html',html)
