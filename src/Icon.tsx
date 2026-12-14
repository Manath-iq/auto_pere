const paths = {
  arrow: 'M5 19 19 5M5 5h14v14',
  up: 'M12 22V2M4 10l8-8 8 8',
  close: 'M5 5l14 14M5 19 19 5',
  star: 'm12 2 3 6.5 7 .9-5.2 5 1.4 7L12 18l-6.2 3.4 1.4-7-5.2-5 7-.9Z',
}
export default function Icon({name='arrow'}:{name?:keyof typeof paths}) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em"
    style={{display:'inline-block',verticalAlign:'-.12em'}}
    fill={name==='star'?'currentColor':'none'} stroke="currentColor"
    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]}/>
  </svg>
}
