// Crop the supplied portrait in its original coordinates, above the waist.
// An inline SVG keeps the transparent cut-out and the exact same crop at every size.
export default function AdithyaPortrait(){
 return <svg className="adithya-portrait-crop" viewBox="0 0 541 515" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Adithya, Social Media Head" style={{position:"absolute",inset:0,width:"100%",height:"100%",overflow:"hidden"}}><image href="/assets/team/adithya.webp" width="541" height="665"/></svg>;
}
