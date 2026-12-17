export const solutions = [null,
  ['08:16:54','8:16:54'],
  ['WEST-04 08:16:40','WEST04 08:16:40','west-04 8:16:40','west04 8:16:40'],
  ['PNG DREI','png 3'],
  ['NOTSTROM'],
  ['KLINIK 6','klinik sechs','KRANKENHAUS 6','Krankenhaus Sechs'],
  ['K8 RUHEMODUS'],
  ['sued.cfg 08:17:06','süd.cfg 08:17:06','sued.cfg 8:17:06','SÜD.CFG 8:17:06'],
  ['M7'],
  ['PROFIL VERWECHSELT 17','Profil verwechselt Band 17'],
  ['RH']
]
export const wrong = [null,
  ['08:17:04','08:16','008:16:54','08:16:54x'],
  ['WEST-04','08:16:40','WEST-04 08:31:22','WEST-4 08:16:40','08:16:40 WEST-04'],
  ['3','png','wav drei','png 03','drei png'],
  ['QRWVWURP','NOT','NOT STROM'],
  ['Klinik 7','6 Klinik','6','Klinik','Klinik 06'],
  ['B4 RUHEMODUS','K8','RUHEMODUS K8','K8 AKTIV'],
  ['reserve.cfg 08:17:06','sued 08:17:06','sued.cfg','sued.cfg 08:17:22','sued.cfg 08:17:6'],
  ['7','M','M8','M 7'],
  ['PROFIL VERWECHSELT','PROFIL VERWECHSELT 18','17 PROFIL VERWECHSELT','PROFIL 17'],
  ['R','HR','R H','Ruth Hansen']
]
export const routes = Array.from({length:8},(_,mask)=>{
  const pair = (first,bit)=>mask & bit ? [first+1,first] : [first,first+1]
  return [1,...pair(2,1),...pair(4,2),6,7,...pair(8,4),10]
})
