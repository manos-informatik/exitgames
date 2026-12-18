import { readFile } from 'node:fs/promises'
import { packages } from '../dist/archiv.js'
import { prepare } from '../dist/etappen.js'

// Im Node-Test alle Pakete einlesen. Chrome muss die echten Freigaben abwarten.
await prepare(Object.keys(packages), async url=>new Response(await readFile('dist/'+url)))

export const solutions = [null,
  ['08:16:54 9','8:16:54 9'],
  ['WEST-04 08:16:40 08:31:22','WEST04 08:16:40 08:31:22','west-04 8:16:40 8:31:22','west04 8:16:40 08:31:22'],
  ['PNG C7C0 DREI','png c7c0 3'],
  ['NOTSTROM FALKE'],
  ['KLINIK 6 R42','klinik sechs r42','KRANKENHAUS 6 R42','Krankenhaus Sechs R42'],
  ['K8 RUHEMODUS 08:17:07','k8 ruhemodus 8:17:07'],
  ['sued.cfg 8cea220b 08:17:06','süd.cfg 8CEA220B 08:17:06','sued.cfg 8cea220b 8:17:06','SÜD.CFG 8cea220b 8:17:06'],
  ['M7'],
  ['173068 PROFIL VERWECHSELT 17','0x2a40c Profil verwechselt Band 17','0x0002A40C PROFIL VERWECHSELT 17'],
  ['RH Q']
]
export const wrong = [null,
  ['08:16:54','08:17:04 9','08:16','008:16:54 9','08:16:54 8'],
  ['WEST-04 08:16:40','WEST-03 08:15:49 08:31:18','WEST-04 08:31:22 08:16:40','WEST-4 08:16:40 08:31:22'],
  ['PNG DREI','PNG 8950 DREI','wav C7C0 drei','png c7c0 03','drei png'],
  ['NOTSTROM','QRWVWURP IDONH','NOTSTROM ADLER','NOT STROM'],
  ['Klinik 7 R42','Klinik 6','Klinik 6 D19','Depot 5 D19','Klinik 06 R42'],
  ['B4 RUHEMODUS 08:17:07','K8','K8 RUHEMODUS','K8 AKTIV 08:17:02','K8 RUHEMODUS 08:17:08'],
  ['sued.cfg 08:17:06','ost.cfg 8cea220b 08:17:06','sued.cfg 8cea220b 08:17:22','sued.cfg 8cea2200 08:17:06','sued.cfg 8cea220b 08:17:6'],
  ['7','M','M9','M2','M 7'],
  ['PROFIL VERWECHSELT 17','173067 PROFIL VERWECHSELT 17','173068 PROFIL VERWECHSELT 14','173068 SIGNAL UNVOLLSTÄNDIG 17'],
  ['RH','RH A','HR Q','R H','Ruth Hansen']
]
export const routes = Array.from({length:8},(_,mask)=>{
  const pair = (first,bit)=>mask & bit ? [first+1,first] : [first,first+1]
  return [1,...pair(2,1),...pair(4,2),6,7,...pair(8,4),10]
})
