export const regions: Record<string,string[]> = {Norte:['AC','AM','RR','RO','PA','AP','TO'],Nordeste:['MA','PI','CE','RN','PB','PE','AL','SE','BA'],'Centro-Oeste':['MT','MS','GO','DF'],Sudeste:['MG','ES','RJ','SP'],Sul:['PR','SC','RS']};
export const names:Record<string,string>={AC:'Acre',AM:'Amazonas',RR:'Roraima',RO:'Rondônia',PA:'Pará',AP:'Amapá',TO:'Tocantins',MA:'Maranhão',PI:'Piauí',CE:'Ceará',RN:'Rio Grande do Norte',PB:'Paraíba',PE:'Pernambuco',AL:'Alagoas',SE:'Sergipe',BA:'Bahia',MT:'Mato Grosso',MS:'Mato Grosso do Sul',GO:'Goiás',DF:'Distrito Federal',MG:'Minas Gerais',ES:'Espírito Santo',RJ:'Rio de Janeiro',SP:'São Paulo',PR:'Paraná',SC:'Santa Catarina',RS:'Rio Grande do Sul'};
export type Dealer={id:string;name:string;city:string;uf:string;address:string;phone:string;segment:string;whatsapp?:string;dn?:string;maps?:string};
export const dealers:Dealer[]=[
['Mônaco Diesel','Ananindeua','PA','Rodovia BR 316 Km 06, Águas Lindas, CEP 67020-000','9130755000','91991047700'],
['Sulpará','Parauapebas','PA','Estrada de Acesso à Ferrovia, Km 4,5, Distrito Industrial, CEP 68515-000','9433469950'],
['Mônaco Diesel','Macapá','AP','Rodovia Duca Serra, 1721, km 03','08000005214'],
['Bravo Caminhões','Itabuna','BA','Rodovia BR 101, S/N, KM 502','7321029600'],
['Mônaco Diesel','Bacabal','MA','BR 316, Km 365, Lote 05','08000005214'],
['Veneza Diesel','Recife','PE','Av. Marechal Mascarenhas de Morais, 1413','8121294200'],
['Futura Caminhões','Anápolis','GO','Av. Brasil, 3697','6233119600'],
['Belcar Caminhões','Itumbiara','GO','Via Expressa Julio Borges de Souza, 6540','6434046006'],
['Mônaco Diesel','Sinop','MT','Rua Colonizador Enio Pipino, 7465, Industrial Norte, CEP 78550-556','6635150935'],
['Maggi Caminhões','Itu','SP','Estrada Municipal do Jacu, 75','11979530162'],
['Veminas Caminhões','Sete Lagoas','MG','Rodovia BR 040, Km 469','3133699000'],
['Monvep','Curvelo','MG','Rodovia BR 135, Km 44, 1848','3837225007'],
['Icavel','Foz do Iguaçu','PR','Av. Olimpio Rafagni, 3333','4530267400'],
['Servopa Caminhões','Curitiba','PR','Rodovia BR 116, 21130, km 9','4132126000'],
['Breitkopf Caminhões','Mafra','SC','Rodovia BR 116, Km 03','4736423100']
].map(([name,city,uf,address,phone,whatsapp],i)=>({id:String(i),name,city,uf,address,phone,whatsapp,segment:'Caminhões & Ônibus'}));