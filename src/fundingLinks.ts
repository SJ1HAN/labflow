// The snapshot was collected on IRIS; the agency is not the source platform.
export const irisNoticeList='https://www.iris.go.kr/contents/retrieveBsnsAncmListView.do';
export const nrfProgramGuide='https://webzine.nrf.re.kr/magazine/2611/sub1.php';
export function noticeLinks(agency:string){return [...(agency==='NRF'?[{label:'NRF program guide',url:nrfProgramGuide}]:[]),{label:'IRIS notice list',url:irisNoticeList}]}
