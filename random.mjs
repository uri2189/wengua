export function toss(){
 return Array.from(crypto.getRandomValues(new Uint8Array(3)),n=>2+(n&1))
}
