let dict: Record<string, string> = {}
let aliases: Record<string, string> = {}

Object.entries(require('mime-db/db.json')).forEach(
  ([mime, { extensions }]: any) => {
    if (extensions?.length) aliases[mime] = extensions[0]
    extensions?.forEach((ext: string) => {
      dict[ext] = mime
    })
  },
)
// Keep only MIME types whose extensions were all claimed by another type.
for (let mime of Object.values(dict)) delete aliases[mime]
;`
export let ext_to_mime = ${JSON.stringify(dict, null, 2)}
export let mime_aliases: Record<string, string> = ${JSON.stringify(aliases, null, 2)}`
