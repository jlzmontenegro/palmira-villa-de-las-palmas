// Manos del baterista en su propio espacio, según el pulso de la canción
const {abs,sin,PI}=Math;
export function palillos(b){const a=abs(sin(PI*b*2)),c=abs(sin(PI*(b-1)/2));return {d:[-.27,.90+.10*a,.30],i:[.17,.76+.17*c,.27],rd:-.10-.45*a,ri:-.05-.6*c}}
