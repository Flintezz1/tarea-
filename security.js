async function generateHashes(){

let password = localStorage.getItem("password")

const sha256 = await hash(password,"SHA-256")
const sha384 = await hash(password,"SHA-384")
const sha512 = await hash(password,"SHA-512")

const pbkdf2 = await pbkdf2Hash(password)

const table = document.getElementById("hashResults")

table.innerHTML=`

<tr>
<td>SHA256</td>
<td>${sha256}</td>
</tr>

<tr>
<td>SHA384</td>
<td>${sha384}</td>
</tr>

<tr>
<td>SHA512</td>
<td>${sha512}</td>
</tr>

<tr>
<td>PBKDF2</td>
<td>${pbkdf2}</td>
</tr>

`

console.log("Password original:",password)
console.log("SHA256:",sha256)
console.log("SHA384:",sha384)
console.log("SHA512:",sha512)
console.log("PBKDF2:",pbkdf2)

}



async function hash(text,algorithm){

const encoder = new TextEncoder()

const data = encoder.encode(text)

const hashBuffer = await crypto.subtle.digest(algorithm,data)

const hashArray = Array.from(new Uint8Array(hashBuffer))

const hashHex = hashArray.map(b => b.toString(16).padStart(2,"0")).join("")

return hashHex

}



async function pbkdf2Hash(password){

const enc = new TextEncoder()

const salt = enc.encode("secure-salt")

const key = await crypto.subtle.importKey(
"raw",
enc.encode(password),
{ name:"PBKDF2"},
false,
["deriveBits"]
)

const bits = await crypto.subtle.deriveBits(
{
name:"PBKDF2",
salt:salt,
iterations:100000,
hash:"SHA-256"
},
key,
256
)

const hashArray = Array.from(new Uint8Array(bits))

return hashArray.map(b => b.toString(16).padStart(2,"0")).join("")

}