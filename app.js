// ===== CONFIGURACIÓN FIREBASE NUBE =====
const firebaseConfig = {
    apiKey: "AIzaSyDN-D2ppaXbjT_rT74d2dXaOtWqib3zBQ0",
    authDomain: "stock-material-28674.firebaseapp.com",
    databaseURL: "https://stock-material-28674-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "stock-material-28674",
    storageBucket: "stock-material-28674.firebasestorage.app",
    messagingSenderId: "994809951058",
    appId: "1:994809951058:web:31d0cd19f4dcf49b84408b"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

// ===== VARIABLES GLOBALES =====
let albaranes = []; let albaranSeleccionado = null;
let cables = []; let subconductos = []; let devoluciones = []; 
let materialesGenerales = []; let reporteActual = ''; let empresaActiva = 'Todas';

// CATÁLOGO COMPLETO EXTRAÍDO DIRECTAMENTE DEL EXCEL (198 ITEMS)
const DICCIONARIO_CODIGOS = [
    { cod: "101001J", desc: "Cable de f.o. de exterior PKP holgado de 8 fo.", tipo: "cable", row: 12 },
    { cod: "101003J", desc: "Cable de f.o. de exterior PKP holgado de 16 fo.", tipo: "cable", row: 13 },
    { cod: "101004J", desc: "Cable de f.o. de exterior PKP holgado de 24 fo.", tipo: "cable", row: 14 },
    { cod: "101005J", desc: "Cable de f.o. de exterior PKP holgado de 32 fo.", tipo: "cable", row: 15 },
    { cod: "101006J", desc: "Cable de f.o. de exterior PKP holgado de 48 fo.", tipo: "cable", row: 16 },
    { cod: "101007J", desc: "Cable de f.o. de exterior PKP holgado de 64 fo.", tipo: "cable", row: 17 },
    { cod: "101008J", desc: "Cable de f.o. de exterior PKP holgado de 128 fo.", tipo: "cable", row: 18 },
    { cod: "101009J", desc: "Cable de f.o. de exterior PKP holgado de 256 fo.", tipo: "cable", row: 19 },
    { cod: "101010J", desc: "Cable de f.o. de exterior PKP holgado de 512 fo.", tipo: "cable", row: 20 },
    { cod: "101011J", desc: "Cable de f.o. de exterior KP holgado de 768 fo.", tipo: "cable", row: 21 },
    { cod: "101012J", desc: "Cable de f.o. de exterior KP compacto de 864 fo.", tipo: "cable", row: 22 },
    { cod: "101013J", desc: "Cable de f.o. de exterior KP compacto de 912 fo.", tipo: "cable", row: 23 },
    { cod: "101014J", desc: "Cable de f.o. de interior KT de 8 fo.", tipo: "cable", row: 24 },
    { cod: "101016J", desc: "Cable de f.o. de interior TKT de 16 fo.", tipo: "cable", row: 25 },
    { cod: "101017J", desc: "Cable de f.o. de interior TKT de 24 fo.", tipo: "cable", row: 26 },
    { cod: "101018J", desc: "Cable de f.o. de interior TKT de 32 fo.", tipo: "cable", row: 27 },
    { cod: "101019J", desc: "Cable de f.o. de interior TKT de 48 fo.", tipo: "cable", row: 28 },
    { cod: "101020J", desc: "Cable de f.o. de interior TKT de 64 fo.", tipo: "cable", row: 29 },
    { cod: "101021J", desc: "Cable de f.o. de interior TKT de 128 fo.", tipo: "cable", row: 30 },
    { cod: "101022J", desc: "Cable de f.o. de interior TKT de 256 fo.", tipo: "cable", row: 31 },
    { cod: "101023J", desc: "Cable de f.o. de interior KT de 512 fo.", tipo: "cable", row: 32 },
    { cod: "101074J", desc: "Cable de f.o. 16 VT.", tipo: "cable", row: 33 },
    { cod: "101075J", desc: "Cable de f.o. 32 VT.", tipo: "cable", row: 34 },
    { cod: "101076J", desc: "Cable de f.o. 64 VT.", tipo: "cable", row: 35 },
    { cod: "101085J", desc: "Cable KT 8 fo G.652.D monotubo BLANCO", tipo: "cable", row: 36 },
    { cod: "101082J", desc: "Cable KP 16 fo G.652.D (4x4f+2e) BLANCO", tipo: "cable", row: 37 },
    { cod: "101086J", desc: "Cable FVT micromódulos 16 fo G.657 A2 (4x4f) BLANCO", tipo: "cable", row: 38 },
    { cod: "101083J", desc: "Cable KP 32 fo G.652.D (8x4f) BLANCO", tipo: "cable", row: 39 },
    { cod: "101087J", desc: "Cable FVT micromódulos 32 fo G.657 A2 (8x4f) BLANCO", tipo: "cable", row: 40 },
    { cod: "101084J", desc: "Cable KP 64 fo G.652.D (8x8f) BLANCO", tipo: "cable", row: 41 },
    { cod: "101088J", desc: "Cable FVT micromódulos 64 fo G.657 A2 (8x8f) BLANCO", tipo: "cable", row: 42 },
    { cod: "101024J", desc: "Cable de f.o. de interior riser de 16 fo.", tipo: "cable", row: 43 },
    { cod: "101025J", desc: "Cable de f.o. de interior riser de 24 fo.", tipo: "cable", row: 44 },
    { cod: "101026J", desc: "Cable de f.o. de interior riser de 32 fo.", tipo: "cable", row: 45 },
    { cod: "101027J", desc: "Cable de f.o. de interior riser de 48 fo.", tipo: "cable", row: 46 },
    { cod: "101046J", desc: "Cable de f.o. de exterior KP holgado de 16 fo.", tipo: "cable", row: 47 },
    { cod: "101047J", desc: "Cable de f.o. de exterior KP holgado de 32 fo.", tipo: "cable", row: 48 },
    { cod: "101048J", desc: "Cable de f.o. de exterior KP holgado de 64 fo.", tipo: "cable", row: 49 },
    { cod: "101049J", desc: "Cable de f.o. de exterior KP holgado de 128 fo.", tipo: "cable", row: 50 },
    { cod: "101051J", desc: "Cable de f.o. de exterior riser de 16 fo.", tipo: "cable", row: 51 },
    { cod: "101052J", desc: "Cable de f.o. de exterior riser de 32 fo.", tipo: "cable", row: 52 },
    { cod: "S/N", desc: "2. REPARTIDORES ÓPTICOS, CAJAS DE EMPALME Y CAJAS DE TERMINACIÓN", tipo: "cabecera", row: 53 },
    { cod: "102001J", desc: "Caja de empalme TE FIST-GCO2-BC6, o similar, con bandejas de empalme 5SE para 64 fusiones  Tyco", tipo: "material", row: 54 },
    { cod: "102002J", desc: "Caja de empalme TE FIST-GCO2-BC6, o similar, con bandejas de empalme 5SE para 128 fusiones Tyco", tipo: "material", row: 55 },
    { cod: "102003J", desc: "Caja de empalme TE FIST-GCO2-BD6, con bandejas de empalme 5SE para 128 (160) fusiones Tyco", tipo: "material", row: 56 },
    { cod: "102003JM", desc: "Caja de empalme RA BPEO-2/128 3M", tipo: "material", row: 57 },
    { cod: "102004J", desc: "Caja de empalme TE FIST-GCO2-BC6, o similar, con bandejas de empalme 5SE para 256 fusiones Tyco", tipo: "material", row: 58 },
    { cod: "102005J", desc: "Caja de empalme TE FIST-GCO2-BD6, con bandejas de empalme 5SE para 256 (320) fusiones Tyco", tipo: "material", row: 59 },
    { cod: "102005JM", desc: "Caja de empalme RA BPEO-2/256 3M", tipo: "material", row: 60 },
    { cod: "102006J", desc: "Caja de empalme TE FIST-GCO2-BD6, o similar, con bandejas de empalme 5SE para 512 fusiones Tyco", tipo: "material", row: 61 },
    { cod: "102007J", desc: "Caja de empalme TE FIST-GCO2-BE6, con bandejas de empalme 5SE para 512 (560) fusiones Tyco", tipo: "material", row: 62 },
    { cod: "102007JM", desc: "Caja de empalme RA BPEO-2/512 3M", tipo: "material", row: 63 },
    { cod: "102010J", desc: "Bloque de 5 bandejas de empalme tipo 5SE", tipo: "material", row: 64 },
    { cod: "102011J", desc: "Kit de sellado termorretráctil para puerto circular en Caja de empalme tipo FIST o similar", tipo: "material", row: 65 },
    { cod: "102011JM", desc: "kit de Sellado Circular 3M hasta 18 mm", tipo: "material", row: 66 },
    { cod: "102012J", desc: "Kit de sellado termorretráctil para puerto oval en Caja de empalme tipo FIST o similar", tipo: "material", row: 67 },
    { cod: "102012JM", desc: "Kit de sellado puerto oval 3M 27 mm", tipo: "material", row: 68 },
    { cod: "102013J", desc: "Splitter 1:4 FSASA2 premontado en bloque de 4UMS con 2 bandejas SC con las fibras preinstaladas para caja FIST Tyco", tipo: "material", row: 69 },
    { cod: "102018JC", desc: "Caja de empalme Corning UCAO MFT7, o similar, con bandejas de empalme para hasta 168 fusiones marcado Orange Corning", tipo: "material", row: 70 },
    { cod: "102018JT", desc: "Caja de empalme FOSC350C. Con bandejas de empalme para capacidad de hasta 168 fusiones. Incluye etiquetas de Orange.", tipo: "material", row: 71 },
    { cod: "102022JC", desc: "Caja terminal UCA8 con 1 Splitter 1:16 y 8 puertos de salida conectorizados y premontados marcado Orange Corning", tipo: "material", row: 72 },
    { cod: "102022JT", desc: "Caja terminal OT8 con 1 Splitter 1:16 y 8 puertos de salida conectorizados y premontados marcado Orange Tyco", tipo: "material", row: 73 },
    { cod: "102023JC", desc: "Caja terminal UCA16 con 1 Splitter 1:16 y 16 puertos de salida conectorizados y premontados marcado Orange Corning", tipo: "material", row: 74 },
    { cod: "102023JT", desc: "Caja terminal OT16 con 1 Splitter 1:16 y 16 puertos de salida conectorizados y premontados marcado Orange Tyco", tipo: "material", row: 75 },
    { cod: "102026JC", desc: "Splitter 1:16 premontado en bandeja de empalme para caja UCA0/8/16 Corning (Compatible con 102018JC/102018TC/102022JC/102022TC/102023JC/102023TC)", tipo: "material", row: 76 },
    { cod: "102026JT", desc: "Splitter 1:16 premontado en bandeja de empalme para caja OT8/16 Tyco (Compatible con 102022JT/102022TT/102023JT/102023TT)", tipo: "material", row: 77 },
    { cod: "102028J", desc: "MOBI Módulo Operador marcado Orange", tipo: "material", row: 78 },
    { cod: "102028T", desc: "MOBI Módulo Operador marcado TESA", tipo: "material", row: 79 },
    { cod: "102029J", desc: "MOBI Módulo Cliente marcado Orange", tipo: "material", row: 80 },
    { cod: "102030J", desc: "Kit de ampliación de 4 adaptadores SC/APC y 4 pig-tails G.657A2 SC/APC \"low loss\"", tipo: "material", row: 81 },
    { cod: "102032J", desc: "16 adaptadores SC/APC y 1 Splitter 1:16 para caja MOBI, o similar, con salidas G.657A2 conectorizadas en conectores SC/APC \"low loss\"", tipo: "material", row: 82 },
    { cod: "102034J", desc: "Caja terminal multipuerto con 4 puertos Optitap®  y rabillo de 50 m marcado Orange", tipo: "material", row: 83 },
    { cod: "102035J", desc: "Caja terminal multipuerto con 4 puertos Optitap®  y rabillo de 100 m marcado Orange", tipo: "material", row: 84 },
    { cod: "102036J", desc: "Caja terminal multipuerto con 4 puertos Optitap®  y rabillo de 150 m marcado Orange", tipo: "material", row: 85 },
    { cod: "102037J", desc: "Caja terminal multipuerto con 8 puertos Optitap®  y rabillo de 50 m marcado Orange", tipo: "material", row: 86 },
    { cod: "102038J", desc: "Caja terminal multipuerto con 8 puertos Optitap®  y rabillo de 100 m marcado Orange", tipo: "material", row: 87 },
    { cod: "102039J", desc: "Caja terminal multipuerto con 8 puertos Optitap®  y rabillo de 150 m marcado ORANGE Corning", tipo: "material", row: 88 },
    { cod: "102040J", desc: "Caja de derivación óptica (IFDB)", tipo: "material", row: 89 },
    { cod: "102045J", desc: "Splitter 1:4 fuera de bandeja (genérico)", tipo: "material", row: 90 },
    { cod: "102047J", desc: "Splitter 1:16 fuera de bandeja (genérico). [No confundir con Splitter 1:16 para MOBI (102032J)]", tipo: "material", row: 91 },
    { cod: "102050J", desc: "Caja de Empalme DiviCAU marcado Jazztel", tipo: "material", row: 92 },
    { cod: "102053J", desc: "Caja de Empalme CAU 128 marcado Orange", tipo: "material", row: 93 },
    { cod: "102057J", desc: "Embellecedor para Caja de derivación óptica", tipo: "material", row: 94 },
    { cod: "102058J", desc: "Retenedor para acometida en MOBI", tipo: "material", row: 95 },
    { cod: "102060J", desc: "Splitter 1:16 para FOSC/Nueva OTE2-16", tipo: "material", row: 96 },
    { cod: "102061J", desc: "Caja MB2 funcionalidad \"operador + cliente\" marcado Orange", tipo: "material", row: 97 },
    { cod: "102062J", desc: "Caja MB2 funcionalidad  operador marcado Orange", tipo: "material", row: 98 },
    { cod: "102067J", desc: "Kit de sellado FOSC para 4 cables Ø7mm", tipo: "material", row: 99 },
    { cod: "102068J", desc: "Kit de sellado FOSC para 1 cable Ø20mm", tipo: "material", row: 100 },
    { cod: "102069J", desc: "Caja Terminal OTE16 o similar IP65 con Splitter 1:16 y 16 puertos de salida conectorizados", tipo: "material", row: 101 },
    { cod: "102072J", desc: "Caja de empalme TENIO B6 equipada para 16 acometidas de cliente", tipo: "material", row: 102 },
    { cod: "102073J", desc: "Splitter 2x1:4 para MOBI", tipo: "material", row: 103 },
    { cod: "102074J", desc: "Soporte poste para nueva OTE2-16", tipo: "material", row: 104 },
    { cod: "102075J", desc: "Caja de derivación estanca tipo TBE-I4 o similar de 2 acometidas para cable Flextube G.657A2", tipo: "material", row: 105 },
    { cod: "102076J", desc: "Kit de extensión FIST de BC a BD", tipo: "material", row: 106 },
    { cod: "102077J", desc: "Kit de extensión FIST de BD a BE", tipo: "material", row: 107 },
    { cod: "102084J", desc: "Bandeja de FO 19_ETSI F200 con capacidad para 16SC, dos bandeja de empalme de 12 posiciones y 8 tap", tipo: "material", row: 108 },
    { cod: "102085J", desc: "Suministro de CTO mini Interior módulo de operador, Dotación: divisor 1:16 con 32 adaptadores SC/APC", tipo: "material", row: 109 },
    { cod: "102086J", desc: "Suministro de CTO mini Interior módulo de edificio, Dotación: 16 pigtails+ 32 adaptadores SC/APC, co", tipo: "material", row: 110 },
    { cod: "102087J", desc: "Retenedor para acometida directa en mini CTO multioperador de interior", tipo: "material", row: 111 },
    { cod: "102088J", desc: "Suministro de caja terminal CTO16 FastConnect con 1 Splitter 1:16 y 16 puertos de salida conectorizados y premontados marcado Orange", tipo: "material", row: 112 },
    { cod: "102089J", desc: "Suministro de caja terminal MiniCTO16 FastConnect con 16 puertos de salida marcado Orange", tipo: "material", row: 113 },
    { cod: "102090J", desc: "Suministro de caja terminal MiniCTO16 FastConnect con 1 Splitter 1:16 y 16 puertos de salida marcado Orange", tipo: "material", row: 114 },
    { cod: "102091J", desc: "Suministro de caja Terminal miniOTE2-8 con 1 Splitter 1:16 y 8 puertos de salida conectorizados Optitap, con marcado Orange", tipo: "material", row: 115 },
    { cod: "102092J", desc: "Suministro de caja Terminal OTE2-8 con 1 Splitter 1:16 y 8 puertos de salida conectorizados Optitap, con marcado Orange", tipo: "material", row: 116 },
    { cod: "102093J", desc: "Suministro de caja de empalme BPEO-1,5 hasta 128 fusiones, con marcado Orange", tipo: "material", row: 117 },
    { cod: "102075J", desc: "Caja de derivación estanca tipo TBE-I4 o similar de 2 acometidas para cable Flextube G.657A2", tipo: "material", row: 105 },
    { cod: "102112J", desc: "Suministro de Splitter 1:16 planar preconectorizado", tipo: "material", row: 119 },
    { cod: "102113J", desc: "Suministro de Splitter 1:4 3M fuera de bandeja", tipo: "material", row: 120 },
    { cod: "102114J", desc: "Armario Intemperie CTO 48 NO DV", tipo: "material", row: 121 },
    { cod: "102115J", desc: "Armario Intemperie CTO 48 1DV16", tipo: "material", row: 122 },
    { cod: "102117J", desc: "Splitter 1:4 fuera de Bandeja conectorizado SC/APC para instalar en Armario Intemperie o RACK conectorizado.", tipo: "material", row: 123 },
    { cod: "102118J", desc: "Bandeja de F.O 19 ETSI F200 Splitter 1:4", tipo: "material", row: 124 },
    { cod: "102119J", desc: "TENIO B6 64 FO", tipo: "material", row: 125 },
    { cod: "102120J", desc: "TENIO C6 128 FO.", tipo: "material", row: 126 },
    { cod: "102122J", desc: "Bandeja F.O 19 con Splitter 1:16", tipo: "material", row: 127 },
    { cod: "102124J", desc: "Kit Sellado salida cable para TENIO-SKG2-13/16mm", tipo: "material", row: 128 },
    { cod: "102125J", desc: "CTO retractable con DV4 SC/APC", tipo: "material", row: 129 },
    { cod: "102126J", desc: "kit decuperación fibra para CTO retractable", tipo: "material", row: 130 },
    { cod: "102128J", desc: "Bandeja Splitter 1:16 para caja FIST", tipo: "material", row: 131 },
    { cod: "102129J", desc: "Obt.Cre.XAGA-500-43/8-150-INT", tipo: "material", row: 132 },
    { cod: "102130J", desc: "Obt.Cre.XAGA-500-100/25-260-INT", tipo: "material", row: 133 },
    { cod: "102131J", desc: "Adptador LC/APC Duplex 8Âº para CTO MB2 interior.", tipo: "material", row: 134 },
    { cod: "102132J", desc: "Splitter 1:16 MB2 Operador + Cliente  FIST-FSASA2-116-1O-2-ES16", tipo: "material", row: 135 },
    { cod: "102133J", desc: "Splitter 1:16 MB2 Operador FIST-FSASA2-116-1O-3-ES07", tipo: "material", row: 136 },
    { cod: "102134J", desc: "Cassette WDM HD VAM OMX HDX3", tipo: "material", row: 137 },
    { cod: "102135J", desc: "Caja SEC Retractable", tipo: "material", row: 138 },
    { cod: "102136J", desc: "MST 4 puertos DV4 50mts", tipo: "material", row: 139 },
    { cod: "102137J", desc: "MST 4 puertos DV4 100mts", tipo: "material", row: 140 },
    { cod: "102138J", desc: "MST 4 puertos DV4 150mts", tipo: "material", row: 141 },
    { cod: "102139J", desc: "Caja SCIL-A-S48 de 8 puertos funcionalidad CTO_C.Empalme", tipo: "material", row: 142 },
    { cod: "102140J", desc: "Cable IFC de 8 fibras para OMX de planta externa", tipo: "material", row: 143 },
    { cod: "102141J", desc: "Bandeja de 32 F.O 19' equipado con 2 Splitter 1:16", tipo: "material", row: 144 },
    { cod: "102142J", desc: "CTO sec prodigy 8 puertos +1dv16 gris", tipo: "material", row: 145 },
    { cod: "102143J", desc: "CTO satelite sec prodigy 8 puertos gris", tipo: "material", row: 146 },
    { cod: "102144J", desc: "CTO de exterior ip68 fastconect ssc2801-tm 8 p 1:8", tipo: "material", row: 147 },
    { cod: "102145J", desc: "CTO ext ip68 fastconect 16p sin Splitter", tipo: "material", row: 148 },
    { cod: "102146J", desc: "CTO de exterior ip68 fastconect 16 p ip68  1:8", tipo: "material", row: 149 },
    { cod: "102147J", desc: "CTO de exterior ip65/ip67 16 p coneCTOr  intemperio", tipo: "material", row: 150 },
    { cod: "102148J", desc: "CTO ext ip67 16 p conect Splitter 1:8", tipo: "material", row: 151 },
    { cod: "102149J", desc: "Mini CTO exterior 16 puert sin Splitter", tipo: "material", row: 152 },
    { cod: "102151J", desc: "Splitter 1:8 casset CTO in multi-oper", tipo: "material", row: 153 },
    { cod: "102152J", desc: "Splitter preconect 1:4 plc 900 micras", tipo: "material", row: 154 },
    { cod: "102153J", desc: "Splitter preconec  1:8 plc 900 micras", tipo: "material", row: 155 },
    { cod: "102154J", desc: "Splitter preconect 1:16 plc 900 micra", tipo: "material", row: 156 },
    { cod: "102155J", desc: "Splitter plc 1:8 (g657a2)", tipo: "material", row: 157 },
    { cod: "S/N", desc: "MATERIAL MENUDO", tipo: "cabecera", row: 158 },
    { cod: "D15060170016", desc: "ANCLA TIPO A PARA PASOS AEREOS", tipo: "material", row: 159 },
    { cod: "D08140040015", desc: "ANILLA TIPO 1 PARA GRAPA (BOLSA DE 100 UNIDADES) (CAJA DE 1000 UNIDADES)", tipo: "material", row: 160 },
    { cod: "D15120060001", desc: "ARANDELA CUADRADA", tipo: "material", row: 161 },
    { cod: "D15160010022", desc: "BRIDA 300X4,8(BOLSA DE 100 UNIDADES)", tipo: "material", row: 162 },
    { cod: "D15160010023", desc: "BRIDA 370X7,6(BOLSA DE 100 UNIDADES)", tipo: "material", row: 163 },
    { cod: "D15160010025", desc: "BRIDA/CINTILLO REUTILIZABLE KIT(INCLUYE 75 CABEZAS)", tipo: "material", row: 164 },
    { cod: "D15160010025", desc: "CABEZA PARA BRIDA/CINTILLO REUTILIZABLE(SOLO CABEZA, BOLSA DE 75 UNIDADES)", tipo: "material", row: 165 },
    { cod: "D06020040001", desc: "CABLE DE ACERO 1,6(CON CUBIERTA PLASTIFICADA)", tipo: "material", row: 166 },
    { cod: "D15120060001", desc: "CHUPETA M16(TUERCA CANCAMO)", tipo: "material", row: 167 },
    { cod: "D02180260004", desc: "CINTA AISLANTE NARANJA", tipo: "material", row: 168 },
    { cod: "D02180260019", desc: "CINTA AISLANTE NEGRA", tipo: "material", row: 169 },
    { cod: "D15020160005", desc: "CINTA PERFORADA PARA TUBO DE SALIDA(SOLO PARA AVERIAS)", tipo: "subconducto", row: 170 },
    { cod: "D08140430234", desc: "CONJUNTO RETENCION ANCLAJE KP ᴓ 11 MM AMARILLO 500316", tipo: "material", row: 171 },
    { cod: "D08140430238", desc: "CONJUNTO RETENCION SUSPENSION KP ᴓ 11 MM AMARILLO 500317", tipo: "material", row: 172 },
    { cod: "D08140430235", desc: "CONJUNTO RETENCION ANCLAJE KP ᴓ 12 MM ROJO 500318", tipo: "material", row: 173 },
    { cod: "D08140430240", desc: "CONJUNTO RETENCION SUSPENSION KP ᴓ 12 MM ROJO 500319", tipo: "material", row: 174 },
    { cod: "D08140430233", desc: "CONJUNTO RETENCION ANCLAJE F.O. MULTIUSOS MARRON 500321", tipo: "material", row: 175 },
    { cod: "D08140430239", desc: "CONJUNTO RETENCION SUSPENSION F.O. MULTIUSOS MARRON 500330", tipo: "material", row: 176 },
    { cod: "D08140430361", desc: "CONJUNTO RETENCION ANCLAJE F.O. ᴓ 18 MM ROJO 500283", tipo: "material", row: 177 },
    { cod: "D08140430362", desc: "CONJUNTO RETENCION SUSPENSION F.O. ᴓ 18 MM ROJO 500291", tipo: "material", row: 178 },
    { cod: "D15020020012", desc: "CUERDA NEGRA (200 METROS POR ROLLO)", tipo: "material", row: 179 },
    { cod: "D15020020012", desc: "CUERDA NEGRA (1300 METROS POR ROLLO)", tipo: "material", row: 180 },
    { cod: "D19040050017", desc: "DIGITO 0-9 Y GUION 20MM", tipo: "material", row: 181 },
    { cod: "D19040050014", desc: "DIGITO \"E\" DE ORANGE", tipo: "material", row: 182 },
    { cod: "U61060110003", desc: "ESCUADRA ANCLAJE PARA RETENCION CABLES DE ACOMETIDA", tipo: "material", row: 183 },
    { cod: "D19040050014", desc: "ETIQUETAS ORANGE 3M(JUEGO DE 100 CON 200 BRIDAS)", tipo: "material", row: 184 },
    { cod: "D08140410009", desc: "GANCHO ACERO P.AISLADOR - RETENEDOR", tipo: "material", row: 185 },
    { cod: "D08140120023", desc: "GRAPA DE PARED 00 (BOLSA DE 100 UNIDADES) (CAJA DE 1200 UNIDADES)", tipo: "material", row: 186 },
    { cod: "D08140120020", desc: "GRAPA DE PARED 0 DE 12MM (BOLSA DE 100 UNIDADES) (CAJA DE 1200 UNIDADES)", tipo: "material", row: 187 },
    { cod: "D08140120021", desc: "GRAPA DE PARED 1 DE 16MM (BOLSA DE 100 UNIDADES) (CAJA DE 1200 UNIDADES)", tipo: "material", row: 188 },
    { cod: "D08140320011", desc: "GUARDACABO Nº9", tipo: "material", row: 189 },
    { cod: "D19040090004", desc: "HILO DE COSER", tipo: "material", row: 190 },
    { cod: "D09260020001", desc: "MARCO CON PUERTA348X356 (PARA REGISTROS)", tipo: "material", row: 191 },
    { cod: "D04060060001", desc: "MONOTUBO 25 X 2 NEGRO", tipo: "subconducto", row: 192 },
    { cod: "D04060060002", desc: "MONOTUBO 32 X 2,4 NEGRO", tipo: "subconducto", row: 193 },
    { cod: "D04060060009", desc: "MONOTUBO 40 X 2,4 NEGRO", tipo: "subconducto", row: 194 },
    { cod: "D04100030005", desc: "OBTURADOR  INFLABLE DE 25 (OKT25)", tipo: "material", row: 195 },
    { cod: "D04100030002", desc: "OBTURADOR INFLABLE DE 32 (OKT32)", tipo: "material", row: 196 },
    { cod: "D04100030001", desc: "OBTURADOR INFLABLE DE 40 (OKT40)", tipo: "material", row: 197 },
    { cod: "D04100030003", desc: "OBTURADOR INFLABLE DE 63 (OKT63)", tipo: "material", row: 198 },
    { cod: "D04100030004", desc: "OBTURADOR INFLABLE DE 110 (OKT110)", tipo: "material", row: 199 },
    { cod: "D15120120072", desc: "PASANTE ESPARRAGO ROSCADO M16 (2 TUERCAS + 2 ARANDELAS)", tipo: "material", row: 200 },
    { cod: "D08140240129", desc: "PREFORMADO DE AMARRE 1,6MM", tipo: "material", row: 201 },
    { cod: "D08140430363", desc: "RETENEDOR F.O. ACOMETIDAS CON GANCHO", tipo: "material", row: 202 },
    { cod: "D15060170014", desc: "TACO 10X25 PARA TORNILLO 6MM (BOLSA 50UNI)", tipo: "material", row: 203 },
    { cod: "D15060170015", desc: "TACO M10 CON ARGOLLA", tipo: "material", row: 204 },
    { cod: "D09300040026", desc: "TAPA FUNDICIÓN JC", tipo: "material", row: 205 },
    { cod: "D09300040027", desc: "TAPA FUNDICIÓN HSK", tipo: "material", row: 206 },
    { cod: "D09300040024", desc: "TAPA ORANGE FUNDICION JM(2 HOJAS)", tipo: "material", row: 207 },
    { cod: "D09300040025", desc: "TAPA ORANGE FUNDICION JG(4 HOJAS)", tipo: "material", row: 208 },
    { cod: "D07080080147", desc: "TAPON CUATRIPOLAR METAL 32MM(4-32)", tipo: "material", row: 209 },
    { cod: "D07080080142", desc: "TAPON LEVA PARA 25MM", tipo: "material", row: 210 },
    { cod: "D07080080143", desc: "TAPON LEVA PARA 32MM", tipo: "material", row: 211 },
    { cod: "D07080080144", desc: "TAPON LEVA PARA 40MM", tipo: "material", row: 212 },
    { cod: "D07080080145", desc: "TAPON TRIPOLAR METAL 32MM(3-32)", tipo: "material", row: 213 },
    { cod: "D07080080146", desc: "TAPON TRIPOLAR METAL 40MM(3-40)", tipo: "material", row: 214 },
    { cod: "D15060170015", desc: "TORNILLO EXPANSION M10 CON TACO", tipo: "material", row: 215 },
    { cod: "D15120120039", desc: "TORNILLO ROSCA MADERA 6*30(CAJA 100UNI)", tipo: "material", row: 216 },
    { cod: "D15120120100", desc: "TORNILLO ROSCA MADERA 6*60(CAJA 100UNI)", tipo: "material", row: 217 },
    { cod: "D07060030039", desc: "TUBO CORRUGADO VERDE 63 mm", tipo: "subconducto", row: 218 },
    { cod: "D07060030040", desc: "TUBO CORRUGADO VERDE 110 mm", tipo: "subconducto", row: 219 },
    { cod: "D04060170013", desc: "TUBO FO 45MM PARA FUSIONES(PROTECTOR EMPALME)(BOLSA DE 100 UNIDADES)", tipo: "material", row: 220 },
    { cod: "D08160050005", desc: "TUBO PG16 de ACEROFLEX", tipo: "material", row: 221 },
    { cod: "D08160050006", desc: "TUBO PG21 de ACEROFLEX", tipo: "material", row: 222 },
    { cod: "D08160050007", desc: "TUBO PG16 de SIN ACERO", tipo: "subconducto", row: 223 },
    { cod: "D08160050008", desc: "TUBO PG21 de SIN ACERO", tipo: "subconducto", row: 224 },
    { cod: "D07060040024", desc: "TUBO PLASTICO 40MM PARA SALIDA LATERAL(KIT CON PIE Y CONO)", tipo: "material", row: 225 },
    { cod: "D15180010001", desc: "ABRAZADERA PARA TUBO DE SALIDA LATERAL", tipo: "subconducto", row: 226 }
];

const CABLE_OPTIONS_HTML = DICCIONARIO_CODIGOS.filter(c => c.tipo === 'cable').map(c => `<option value="${c.desc}">${c.desc}</option>`).join('');
const SUBCONDUCTO_OPTIONS_HTML = DICCIONARIO_CODIGOS.filter(c => c.tipo === 'subconducto').map(c => `<option value="${c.desc}">${c.desc}</option>`).join('');

// Funciones Auxiliares para cargar Imágenes Base64
async function urlToBase64(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) return null;
        const blob = await response.blob();
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(blob);
        });
    } catch (e) {
        return null;
    }
}

function parsearDatosNube(data) {
    if (!data) return [];
    let arr = Array.isArray(data) ? data.filter(item => item !== null && item !== undefined) : Object.values(data);
    return arr.map(item => {
        if (!item.empresa) item.empresa = 'Elecnor'; 
        return item;
    });
}

function filtrarPorEmpresa(arr) {
    if (empresaActiva === 'Todas') return arr;
    return arr.filter(item => item.empresa === empresaActiva);
}

function cambiarEmpresaActiva() {
    empresaActiva = document.getElementById('globalEmpresaFilter').value;
    const sufijo = empresaActiva === 'Todas' ? 'Todas las empresas' : empresaActiva;
    document.getElementById('desc-pendientes').textContent = `Albaranes esperando confirmación (${sufijo}).`;
    document.getElementById('desc-recibidos').textContent = `Historial de entregas (${sufijo}).`;
    document.getElementById('desc-faltantes').textContent = `Incidencias registradas (${sufijo}).`;
    document.getElementById('desc-materiales').textContent = `Stock extraído de los excels (${sufijo}).`;
    
    actualizarOpcionesMaterialesGral(); 
    actualizarUI();
    mostrarToast(`🏢 Mostrando datos de: ${empresaActiva}`);
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    conectarConNube(); 
    configurarEventListeners();
    establecerFechaActual();
    
    document.getElementById('tipoCableInstalacion').innerHTML = CABLE_OPTIONS_HTML;
    document.getElementById('tipoCableEntrada').innerHTML = CABLE_OPTIONS_HTML;
    document.getElementById('tipoCableMerma').innerHTML = CABLE_OPTIONS_HTML;
});

// Mapa oficial de los 41 cables del Excel V16 (filas 12 a 52: 101001J .. 101052J)
function normalizarNombreCableOficial(nombreRaw) {
    const limpio = String(nombreRaw || '').trim();
    if (!limpio) return null;
    const matchCable = DICCIONARIO_CODIGOS.find(
        d => d.row >= 12 && d.row <= 52 && d.desc.trim().toLowerCase() === limpio.toLowerCase()
    );
    return matchCable ? matchCable.desc : null;
}

let saneamientoCablesEjecutado = false;

function sanearYUnificarCablesEnNube() {
    if (saneamientoCablesEjecutado || !Array.isArray(cables) || cables.length === 0) return;

    let huboCambios = false;
    const cablesLimpios = [];
    const materialesReubicados = [];

    cables.forEach(c => {
        const metros = parseFloat(c.metros) || 0;
        // 1. Eliminar registros fantasma de 0 metros (basura de albaranes antiguos)
        if (metros <= 0) {
            huboCambios = true;
            return;
        }

        const nombreActual = String(c.tipoCable || '').trim();
        const nombreOficial = normalizarNombreCableOficial(nombreActual);

        if (nombreOficial) {
            // 2. Es uno de los 41 cables oficiales: unificamos su nombre exacto (evita duplicados MAYÚSCULAS/minúsculas)
            if (c.tipoCable !== nombreOficial) {
                c.tipoCable = nombreOficial;
                huboCambios = true;
            }
            cablesLimpios.push(c);
        } else {
            // 3. No es uno de los 41 cables (ej: Kit sellado FOSC, Escuadra, Cable acero) -> si tiene cantidad > 0 lo pasamos a Materiales Generales sin perderlo
            huboCambios = true;
            materialesReubicados.push({
                id: c.id,
                empresa: c.empresa || 'Elecnor',
                tipoMaterial: 'general',
                idObra: c.idObra || 'Almacén',
                descripcion: nombreActual.toUpperCase(),
                cantidad: metros,
                accion: c.accion || 'entrada',
                fecha: c.fecha || new Date().toISOString().split('T')[0],
                observaciones: c.observaciones || '',
                idAlbaranAsociado: c.idAlbaranAsociado
            });
        }
    });

    // Limpiamos también posibles registros de 0m/0u en subconductos y materiales generales
    const subLenAntes = subconductos.length;
    subconductos = subconductos.filter(s => (parseFloat(s.metros) || 0) > 0);
    if (subconductos.length !== subLenAntes) huboCambios = true;

    const matLenAntes = materialesGenerales.length;
    materialesGenerales = materialesGenerales.filter(m => (parseFloat(m.cantidad) || 0) > 0);
    if (materialesGenerales.length !== matLenAntes) huboCambios = true;

    if (materialesReubicados.length > 0) {
        const idsExistentes = new Set(materialesGenerales.map(m => m.id));
        materialesReubicados.forEach(mr => {
            if (!idsExistentes.has(mr.id)) materialesGenerales.push(mr);
        });
    }

    saneamientoCablesEjecutado = true;

    if (huboCambios) {
        cables = cablesLimpios;
        guardarTodosLosDatos();
        mostrarToast('✅ Módulo Cables unificado y registros de 0m limpiados');
    }
}

let cargasInicialesFirebase = { cables: false, subconductos: false, materiales: false };
function intentarSaneamientoInicial() {
    if (cargasInicialesFirebase.cables && cargasInicialesFirebase.subconductos && cargasInicialesFirebase.materiales) {
        sanearYUnificarCablesEnNube();
    }
}

function conectarConNube() {
    db.ref('albaranes').on('value', (snapshot) => { albaranes = parsearDatosNube(snapshot.val()); actualizarUI(); });
    db.ref('cables').on('value', (snapshot) => { cables = parsearDatosNube(snapshot.val()); cargasInicialesFirebase.cables = true; intentarSaneamientoInicial(); actualizarUI(); });
    db.ref('subconductos').on('value', (snapshot) => { subconductos = parsearDatosNube(snapshot.val()); cargasInicialesFirebase.subconductos = true; intentarSaneamientoInicial(); actualizarUI(); });
    db.ref('devoluciones').on('value', (snapshot) => { devoluciones = parsearDatosNube(snapshot.val()); actualizarUI(); });
    db.ref('materialesGenerales').on('value', (snapshot) => { materialesGenerales = parsearDatosNube(snapshot.val()); cargasInicialesFirebase.materiales = true; intentarSaneamientoInicial(); actualizarOpcionesMaterialesGral(); actualizarUI(); });
}

function actualizarUI() {
    actualizarContadores();
    const tabActiva = document.querySelector('.tab-btn.active')?.dataset?.tab;
    if (tabActiva === 'cables') { mostrarMateriales('cable'); actualizarStockDisplay('cable'); }
    else if (tabActiva === 'subconductos') { mostrarMateriales('subconducto'); actualizarStockDisplay('subconducto'); }
    else if (tabActiva === 'materiales') { mostrarMaterialesGenerales(); }
    else if (tabActiva === 'devoluciones') { mostrarDevoluciones(); }
    else if (tabActiva !== 'reportes') { mostrarAlbaranes(); }
}

function limpiarUndefined(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function guardarTodosLosDatos() {
    try {
        db.ref('albaranes').set(limpiarUndefined(albaranes));
        db.ref('cables').set(limpiarUndefined(cables));
        db.ref('subconductos').set(limpiarUndefined(subconductos));
        db.ref('devoluciones').set(limpiarUndefined(devoluciones));
        db.ref('materialesGenerales').set(limpiarUndefined(materialesGenerales));
    } catch (e) {
        console.error(e);
        mostrarToast('❌ Error sincronizando con Firebase.');
    }
}

function cambiarTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-tab="${tab}"]`)?.classList.add('active');
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(`tab-${tab}`)?.classList.add('active');
    actualizarUI();
}

function actualizarContadores() {
    const fAlb = filtrarPorEmpresa(albaranes);
    const faltantesCount = fAlb.filter(a => a.estado === 'recibido' && a.materialFaltante && String(a.materialFaltante).trim() !== "").length;
    
    const elements = {
        'count-pendientes': fAlb.filter(a => a.estado === 'pendiente').length,
        'count-recibidos': fAlb.filter(a => a.estado === 'recibido' && (!a.materialFaltante || String(a.materialFaltante).trim() === "")).length,
        'count-faltantes': faltantesCount,
        'count-cables': filtrarPorEmpresa(cables).filter(c => (parseFloat(c.metros) || 0) > 0).length,
        'count-subconductos': filtrarPorEmpresa(subconductos).filter(s => (parseFloat(s.metros) || 0) > 0).length,
        'count-materiales': filtrarPorEmpresa(materialesGenerales).filter(m => (parseFloat(m.cantidad) || 0) > 0).length,
        'count-devoluciones': filtrarPorEmpresa(devoluciones).length
    };
    for (const [id, valor] of Object.entries(elements)) {
        const el = document.getElementById(id); if (el) el.textContent = valor;
    }
    if (typeof actualizarBadgeAlertas === 'function') actualizarBadgeAlertas();
}

function irAElemento(tab, id) {
    cerrarTodosLosModales();
    if (tab === 'albaran') {
        const alb = albaranes.find(a => a.id === id);
        if (alb) {
            if (alb.estado === 'pendiente') tab = 'pendientes';
            else if (alb.materialFaltante && String(alb.materialFaltante).trim() !== "") tab = 'faltantes';
            else tab = 'recibidos';
        }
    }
    cambiarTab(tab);
    setTimeout(() => {
        const card = document.getElementById(`card-${id}`);
        if (card) {
            const gridContenedor = card.closest('.albaranes-grid');
            if (gridContenedor && gridContenedor.style.display === 'none') { gridContenedor.style.display = 'grid'; }
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            card.style.transition = "all 0.5s ease"; card.style.boxShadow = "0 0 0 4px var(--primary-500)"; card.style.transform = "scale(1.02)";
            setTimeout(() => { card.style.boxShadow = "var(--shadow-md)"; card.style.transform = "none"; }, 2000);
        }
    }, 150);
}

// ============================================================================
// ===== NUEVO SISTEMA: GENERADOR DE PLANTILLA EXCELJS EN VIVO ================
// ============================================================================

// ============================================================================
// ===== NUEVO SISTEMA: GENERADOR DE PLANTILLA EXCELJS EN VIVO ================
// ============================================================================

function abrirModalNuevoAlbaranGenerador() {
    const tbody = document.getElementById('catalogoTablaCuerpo');
    tbody.innerHTML = '';
    
    DICCIONARIO_CODIGOS.forEach((item) => {
        const tr = document.createElement('tr');
        const safeDesc = item.desc.replace(/"/g, '&quot;');

        if (item.tipo === 'cabecera') {
            tr.className = 'catalogo-cabecera';
            tr.style.background = '#A6A6A6';
            tr.innerHTML = `
                <td style="background: #A6A6A6;"></td>
                <td style="background: #A6A6A6; font-weight: 700; text-decoration: underline; color: #000; padding: 8px;">${item.desc}</td>
                <td style="background: #A6A6A6; text-align: center; font-weight: 700; color: #000;">.</td>
            `;
        } else {
            const cat = item.row <= 52 ? 'cable' : (item.row <= 157 ? 'cajas' : 'ferreteria');
            tr.className = 'catalogo-fila';
            tr.dataset.cat = cat;
            tr.innerHTML = `
                <td style="color: var(--text-secondary); font-family: monospace;">
                    <input type="hidden" class="gen-cod" value="${item.cod}">
                    ${item.cod}
                </td>
                <td style="font-weight: 500;">
                    <input type="hidden" class="gen-desc" value="${safeDesc}">
                    ${item.desc}
                </td>
                <td style="text-align: center;">
                    <input type="number" class="catalogo-input gen-qty" min="0" step="1" placeholder="0" oninput="this.value = this.value.replace(/[^0-9]/g, ''); actualizarSeleccionFilaCatalogo(this);">
                </td>
            `;
        }
        tbody.appendChild(tr);
    });
    
    const trBoton = document.createElement('tr');
    trBoton.innerHTML = `
        <td colspan="3" style="text-align: center; padding: 16px;">
            <button type="button" class="btn btn-info" onclick="agregarLineaManualGenerador()">➕ Añadir Material Manual (Fuera de Catálogo)</button>
        </td>
    `;
    tbody.appendChild(trBoton);

    document.getElementById('modalGenerarAlbaran').classList.add('active');
    
    const inputFecha = document.getElementById('genFecha');
    if(!inputFecha.value) inputFecha.value = new Date().toISOString().split('T')[0];
}
window.abrirModalNuevoAlbaranGenerador = abrirModalNuevoAlbaranGenerador;

function agregarLineaManualGenerador() {
    const tbody = document.getElementById('catalogoTablaCuerpo');
    const trBoton = tbody.lastElementChild; 
    
    const trManual = document.createElement('tr');
    trManual.className = 'catalogo-fila'; 
    trManual.innerHTML = `
        <td style="padding: 8px;">
            <input type="text" class="gen-cod" placeholder="CÓDIGO" style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;">
        </td>
        <td style="padding: 8px;">
            <input type="text" class="gen-desc" placeholder="Descripción del material..." style="width: 100%; padding: 8px; border: 1px solid #ccc; border-radius: 4px;" required>
        </td>
        <td style="text-align: center; padding: 8px;">
            <input type="number" class="catalogo-input gen-qty" min="1" step="1" placeholder="0" required oninput="this.value = this.value.replace(/[^0-9]/g, '')">
        </td>
    `;
    
    tbody.insertBefore(trManual, trBoton);
}
window.agregarLineaManualGenerador = agregarLineaManualGenerador;

async function generarExcelYRegistrar(e) {
    e.preventDefault();
    mostrarToast('⏳ Generando Excel y guardando Albarán...');
    
    const empresa = document.getElementById('genEmpresa').value;
    const contrata = document.getElementById('genContrata').value.toUpperCase();
    const idEmpresa = document.getElementById('genIdEmpresa').value.toUpperCase() || '134º';
    const idObra = document.getElementById('genIdObra').value.trim().toUpperCase();
    const obraSinParentesis = idObra.replace(/^\([^)]+\)\s*/, '').trim();
    let crLateral = document.getElementById('genCR').value.trim().toUpperCase();
    if (idObra && crLateral.startsWith(idObra)) {
        crLateral = crLateral.slice(idObra.length).replace(/^[-_\s/]+/, '');
    } else if (obraSinParentesis && crLateral.startsWith(obraSinParentesis)) {
        crLateral = crLateral.slice(obraSinParentesis.length).replace(/^[-_\s/]+/, '');
    }
    const poblacion = document.getElementById('genPoblacion').value.toUpperCase();
    
    const rawFecha = document.getElementById('genFecha').value;
    const partesFecha = rawFecha.split('-');
    const fechaExcel = `${partesFecha[2]}/${partesFecha[1]}/${partesFecha[0]}`;

    const encargado = document.getElementById('genEncargado').value.toUpperCase();
    const nAlbaran = document.getElementById('genNAlbaran').value;
    const cuentaCargo = document.getElementById('genCuentaCargo').value;
    const tipoInstalacion = document.getElementById('genTipoInstalacion').value;
    const observaciones = document.getElementById('genObservaciones').value;

    const lineasForm = new Map();
    document.querySelectorAll('.catalogo-fila').forEach(row => {
        const qtyInput = row.querySelector('.gen-qty');
        if (!qtyInput) return;
        const qty = parseFloat(qtyInput.value) || 0;
        const desc = row.querySelector('.gen-desc').value;
        const cod = row.querySelector('.gen-cod').value || "S/N";
        
        const key = cod + '|' + desc.toLowerCase();
        if(lineasForm.has(key)) lineasForm.get(key).cantidad += qty;
        else lineasForm.set(key, { codigo: cod, descripcion: desc, cantidad: qty });
    });

    const lineasFirebase = [];

    try {
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('ALBARAN');

        sheet.pageSetup = { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 1, blackAndWhite: true, horizontalCentered: true, verticalCentered: true, margins: { left: 0.25, right: 0.25, top: 0.5, bottom: 0.5, header: 0.3, footer: 0.3 } };
        sheet.columns = [ { width: 19.14 }, { width: 24.71 }, { width: 25.00 }, { width: 66.43 }, { width: 10.14 } ];

        const borderAll = { top: {style:'thin'}, left: {style:'thin'}, bottom: {style:'thin'}, right: {style:'thin'} };
        const borderOuter = { top: {style:'medium'}, left: {style:'medium'}, bottom: {style:'medium'}, right: {style:'medium'} };
        const fontTitle = { name: 'Arial', size: 20, bold: true, underline: 'single' };
        const fontHeader = { name: 'Times New Roman', size: 10, bold: true };
        const fontHeaderB6 = { name: 'Times New Roman', size: 12, bold: true };
        const fontData = { name: 'Arial', size: 10 };
        const fontTableHeader = { name: 'Times New Roman', size: 12, bold: true };
        const alignCenter = { vertical: 'center', horizontal: 'center' };
        const alignLeft = { vertical: 'center', horizontal: 'left' };
        const fillGris = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFA6A6A6' } };

        sheet.getRow(1).height = 45; 
        try {
            if (empresa === 'Elecnor') {
                const b64_O = (await urlToBase64('O+.jpg')) || (await urlToBase64('O+.png'));
                const b64_Elec = (await urlToBase64('ELECNOR.jpg')) || (await urlToBase64('ELECNOR.png'));
                if (b64_O) { const extO = b64_O.includes('image/png') ? 'png' : 'jpeg'; const imgId1 = workbook.addImage({ base64: b64_O, extension: extO }); sheet.addImage(imgId1, { tl: { col: 1.2, row: 0.1 }, ext: { width: 150, height: 40 } }); }
                if (b64_Elec) { const extE = b64_Elec.includes('image/png') ? 'png' : 'jpeg'; const imgId2 = workbook.addImage({ base64: b64_Elec, extension: extE }); sheet.addImage(imgId2, { tl: { col: 2.5, row: 0 }, ext: { width: 220, height: 60 } }); }
            } else if (empresa === 'Zener') {
                const b64_O = (await urlToBase64('O+.jpg')) || (await urlToBase64('O+.png'));
                const b64_Zen = (await urlToBase64('ZENER.png')) || (await urlToBase64('ZENER.jpg'));
                if (b64_O) { const extO = b64_O.includes('image/png') ? 'png' : 'jpeg'; const imgIdO = workbook.addImage({ base64: b64_O, extension: extO }); sheet.addImage(imgIdO, { tl: { col: 1.2, row: 0.1 }, ext: { width: 150, height: 40 } }); }
                if (b64_Zen) { const extZ = b64_Zen.includes('image/png') ? 'png' : 'jpeg'; const imgIdZ = workbook.addImage({ base64: b64_Zen, extension: extZ }); sheet.addImage(imgIdZ, { tl: { col: 2.5, row: 0.05 }, ext: { width: 220, height: 50 } }); }
            }
        } catch (imgError) { console.error('Error cargando logos:', imgError); }

        sheet.getRow(4).height = 13.5;
        sheet.getRow(5).height = 36.75;
        
        sheet.mergeCells('A5:D5');
        const titleCell = sheet.getCell('A5'); titleCell.value = 'CONTROL SALIDAS MATERIAL MASORANGE 509 PLANTA'; titleCell.font = fontTitle; titleCell.alignment = alignCenter; titleCell.border = borderOuter;
        sheet.getCell('E4').value = idEmpresa; sheet.getCell('E4').font = { name: 'Arial', size: 10, bold: true }; sheet.getCell('E4').alignment = alignCenter; sheet.getCell('E4').border = borderOuter;
        sheet.getCell('E5').value = 'V16'; sheet.getCell('E5').font = { name: 'Times New Roman', size: 14, bold: true, underline: 'single' }; sheet.getCell('E5').alignment = alignCenter; sheet.getCell('E5').border = borderOuter;
        
        sheet.getRow(6).height = 21.75; sheet.getRow(7).height = 20.25; sheet.getRow(8).height = 20.25; sheet.getRow(9).height = 20.45;
        sheet.mergeCells('D6:E6'); sheet.mergeCells('D7:E7'); sheet.mergeCells('D8:E8'); sheet.mergeCells('D9:E9');

        const cabecerasInfo = [['A6', 'ID OBRA', 'B6', idObra, 'C6', 'CR Y LATERAL:', 'D6', crLateral],['A7', 'POBLACION', 'B7', poblacion, 'C7', 'FECHA:', 'D7', fechaExcel],['A8', 'ENCARGADO', 'B8', encargado, 'C8', 'N ALBARAN', 'D8', nAlbaran],['A9', 'CONTRATA', 'B9', contrata, 'C9', 'CUENTA DE CARGO', 'D9', cuentaCargo]];
        cabecerasInfo.forEach(row => { let c1 = sheet.getCell(row[0]); c1.value = row[1]; c1.font = fontHeader; c1.alignment = alignCenter; c1.border = borderOuter; let c2 = sheet.getCell(row[2]); c2.value = row[3]; c2.font = row[0] === 'A6' ? fontHeaderB6 : fontHeader; c2.alignment = alignLeft; c2.border = borderOuter; let c3 = sheet.getCell(row[4]); c3.value = row[5]; c3.font = fontHeader; c3.alignment = alignCenter; c3.border = borderOuter; let c4 = sheet.getCell(row[6]); c4.value = row[7]; c4.font = fontHeader; c4.alignment = alignCenter; c4.border = borderOuter; });

        sheet.getRow(10).height = 10;

        // ACTIVAR EL BOTÓN DE AUTO-FILTRO EN LA FILA 11
        sheet.autoFilter = 'A11:E11';

        sheet.getRow(11).height = 15.75;
        sheet.mergeCells('B11:D11');
        ['A', 'B', 'C', 'D', 'E'].forEach(col => {
            sheet.getCell(`${col}11`).fill = fillGris;
            sheet.getCell(`${col}11`).border = borderAll;
            sheet.getCell(`${col}11`).font = fontTableHeader;
        });
        sheet.getCell('A11').value = 'CODIGO'; sheet.getCell('A11').alignment = alignLeft;
        sheet.getCell('B11').value = 'DESCRIPCION'; sheet.getCell('B11').alignment = alignLeft;
        sheet.getCell('E11').value = 'Uds/mts'; sheet.getCell('E11').alignment = alignCenter;

        // Generamos las filas EXACTAMENTE basándonos en el row id para mantener la estructura Excel original V16
        for(let r = 12; r <= 226; r++) { // El Excel V16 original llega hasta la fila 231 antes de las firmas
            const rowEx = sheet.getRow(r);
            rowEx.height = 20.1;

            const itemCatalogo = DICCIONARIO_CODIGOS.find(d => d.row === r);
            let cod = '', desc = '', qty = '';
            let hidden = true;

            if (itemCatalogo) {
                cod = itemCatalogo.cod === 'S/N' ? '' : itemCatalogo.cod;
                desc = itemCatalogo.desc;
                
                const key = itemCatalogo.cod + '|' + itemCatalogo.desc.toLowerCase();
                if(lineasForm.has(key)) {
                    qty = lineasForm.get(key).cantidad;
                    lineasForm.delete(key);
                    if (qty > 0) {
                        hidden = false;
                        lineasFirebase.push({ codigo: itemCatalogo.cod, descripcion: itemCatalogo.desc.toUpperCase(), cantidad: qty, tipo_interno: itemCatalogo.tipo });
                    }
                }

                // SI ES UNA FILA DE CABECERA (Como la 53 o la 158) PINTAMOS TODAS LAS CELDAS A..E ANTES DE COMBINAR
                if (itemCatalogo.tipo === 'cabecera' || r === 53 || r === 158) {
                    const fontCabecera = { name: 'Arial', size: 10, bold: true, underline: 'single' };
                    sheet.getCell(`A${r}`).value = cod;
                    sheet.getCell(`B${r}`).value = desc;
                    sheet.getCell(`E${r}`).value = '.';
                    ['A', 'B', 'C', 'D', 'E'].forEach(col => {
                        const c = sheet.getCell(`${col}${r}`);
                        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFA6A6A6' } };
                        c.border = { ...borderAll };
                        c.font = { ...fontCabecera };
                        c.alignment = col === 'E' ? { ...alignCenter } : { ...alignLeft };
                    });
                    sheet.mergeCells(`B${r}:D${r}`);
                    rowEx.hidden = false; 
                    continue; 
                }
            }
            
            // Fila de Material Normal
            rowEx.hidden = hidden; 
            sheet.getCell(`A${r}`).value = cod; sheet.getCell(`A${r}`).font = fontData; sheet.getCell(`A${r}`).alignment = alignLeft; sheet.getCell(`A${r}`).border = borderAll;
            sheet.mergeCells(`B${r}:D${r}`); sheet.getCell(`B${r}`).value = desc; sheet.getCell(`B${r}`).font = fontData; sheet.getCell(`B${r}`).alignment = alignLeft; sheet.getCell(`B${r}`).border = borderAll;
            sheet.getCell(`E${r}`).value = qty === 0 ? '' : qty; sheet.getCell(`E${r}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`E${r}`).alignment = alignCenter; sheet.getCell(`E${r}`).border = borderAll;
        }

        // AÑADIMOS EXTRAS (Los 73 materiales viejos o cosas escritas a mano) AL FINAL, JUSTO ANTES DE LAS FIRMAS
        let extraRow = 232;
        let tablaHtmlStr = '<table class="table-preview" style="width:100%; border-collapse:collapse; font-size:12px;"><tr><th style="background:#B0B0B0; border:1px solid #ccc; text-align:left; color:black;">CODIGO</th><th style="background:#B0B0B0; border:1px solid #ccc; text-align:left; color:black;">DESCRIPCION</th><th style="background:#B0B0B0; border:1px solid #ccc; text-align:center; color:black;">Uds/mts</th></tr>';

        lineasFirebase.forEach(lin => {
            tablaHtmlStr += `<tr><td style="padding:4px; border:1px solid #ccc;">${lin.codigo}</td><td style="padding:4px; border:1px solid #ccc;">${lin.descripcion}</td><td style="padding:4px; border:1px solid #ccc; text-align:center; font-weight:bold;">${lin.cantidad}</td></tr>`;
        });

        lineasForm.forEach(lin => {
            if (lin.cantidad > 0) {
                const rowEx = sheet.getRow(extraRow); rowEx.height = 20.1;
                sheet.getCell(`A${extraRow}`).value = lin.codigo; sheet.getCell(`A${extraRow}`).font = fontData; sheet.getCell(`A${extraRow}`).alignment = alignLeft; sheet.getCell(`A${extraRow}`).border = borderAll;
                sheet.mergeCells(`B${extraRow}:D${extraRow}`); sheet.getCell(`B${extraRow}`).value = lin.descripcion.toUpperCase(); sheet.getCell(`B${extraRow}`).font = fontData; sheet.getCell(`B${extraRow}`).alignment = alignLeft; sheet.getCell(`B${extraRow}`).border = borderAll;
                sheet.getCell(`E${extraRow}`).value = lin.cantidad; sheet.getCell(`E${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll;
                
                let tipo = "general";
                const d = lin.descripcion.toLowerCase();
                if(d.includes("cable") && !d.includes("acero")) tipo = "cable";
                else if(d.includes("subconducto") || d.includes("monotubo")) tipo = "subconducto";

                lineasFirebase.push({ codigo: lin.codigo, descripcion: lin.descripcion.toUpperCase(), cantidad: lin.cantidad, tipo_interno: tipo });
                tablaHtmlStr += `<tr><td style="padding:4px; border:1px solid #ccc;">${lin.codigo}</td><td style="padding:4px; border:1px solid #ccc;">${lin.descripcion.toUpperCase()}</td><td style="padding:4px; border:1px solid #ccc; text-align:center; font-weight:bold;">${lin.cantidad}</td></tr>`;
                extraRow++;
            }
        });
        tablaHtmlStr += '</table>';

        if (lineasFirebase.length === 0) return mostrarToast('❌ Debes indicar la cantidad de al menos un material.');

        extraRow += 1; 
        sheet.getRow(extraRow).height = 24.0;
        sheet.getCell(`A${extraRow}`).value = 'NOMBRE/FIRMA/DNI'; sheet.getCell(`A${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`A${extraRow}`).border = borderOuter; sheet.getCell(`A${extraRow}`).alignment = alignLeft;
        sheet.mergeCells(`B${extraRow}:D${extraRow}`); sheet.getCell(`B${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll; extraRow++;

        sheet.getRow(extraRow).height = 16.9;
        sheet.mergeCells(`A${extraRow}:B${extraRow}`); sheet.getCell(`A${extraRow}`).value = 'FIRMA AUTORIZADO POR ENCARGADO'; sheet.getCell(`A${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`A${extraRow}`).alignment = alignCenter; sheet.getCell(`A${extraRow}`).border = borderOuter;
        sheet.getCell(`C${extraRow}`).value = 'FIRMA ALMACEN Y FECHA'; sheet.getCell(`C${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`C${extraRow}`).alignment = alignCenter; sheet.getCell(`C${extraRow}`).border = borderOuter;
        sheet.getCell(`D${extraRow}`).value = 'FIRMA Y NOMBRE RECEPTOR'; sheet.getCell(`D${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`D${extraRow}`).alignment = alignCenter; sheet.getCell(`D${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll; extraRow++;

        sheet.getRow(extraRow).height = 57.75;
        sheet.mergeCells(`A${extraRow}:B${extraRow}`); sheet.getCell(`A${extraRow}`).border = borderOuter; sheet.getCell(`C${extraRow}`).border = borderOuter; sheet.getCell(`D${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll;

        const nombreArchivoDescarga = construirNombreArchivoAlbaran(idObra, crLateral, false);
        const buffer = await workbook.xlsx.writeBuffer(); const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
        saveAs(blob, nombreArchivoDescarga);

        const albaranId = `ALB-${Date.now().toString().slice(-6)}`;
        lineasFirebase.forEach((lin, idx) => {
            if ((parseFloat(lin.cantidad) || 0) <= 0) return;
            const matId = `GEN-${Date.now().toString().slice(-6)}-${idx}`;
            const nombreCableOficial = normalizarNombreCableOficial(lin.descripcion);
            if (lin.tipo_interno === 'cable' && nombreCableOficial) {
                cables.push({ id: matId, empresa: empresa, tipoMaterial: 'cable', idObra: idObra, tipoCable: nombreCableOficial, metros: lin.cantidad, accion: 'pendiente_recepcion', fecha: rawFecha, observaciones: `Creado automático. Alb: ${albaranId}`, idAlbaranAsociado: albaranId });
            } else if (lin.tipo_interno === 'subconducto') {
                subconductos.push({ id: matId, empresa: empresa, tipoMaterial: 'subconducto', idObra: idObra, tipoSubconducto: lin.descripcion, metros: lin.cantidad, accion: 'pendiente_recepcion', fecha: rawFecha, observaciones: `Creado automático. Alb: ${albaranId}`, idAlbaranAsociado: albaranId, solicitado: false });
            } else {
                materialesGenerales.push({ id: matId, empresa: empresa, tipoMaterial: 'general', idObra: idObra, descripcion: lin.descripcion.toUpperCase(), cantidad: lin.cantidad, accion: 'pendiente_recepcion', fecha: rawFecha, observaciones: `Creado automático. Alb: ${albaranId}`, idAlbaranAsociado: albaranId });
            }
        });

        const archivoInfo = { nombre: nombreArchivoDescarga, tipo: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', tamaño: buffer.byteLength, tablaHtml: tablaHtmlStr, base64: null };
        albaranes.push({ id: albaranId, empresa: empresa, idEmpresa: idEmpresa, contrata: contrata, crLateral: crLateral, poblacion: poblacion, nAlbaran: nAlbaran, idObra: idObra, fecha: rawFecha, cuentaCargo: cuentaCargo, tipoInstalacion: tipoInstalacion, jefeObra: encargado, observaciones: observaciones || 'Generado desde App', estado: 'pendiente', materialFaltante: null, archivo: archivoInfo, isBackorder: false });

        guardarTodosLosDatos(); cerrarTodosLosModales(); 
        mostrarToast(`✅ Albarán ${albaranId} Registrado en Pendientes y Descargado.`);
    } catch (error) { console.error(error); mostrarToast('❌ Error generando el Archivo Excel.'); }
}
window.generarExcelYRegistrar = generarExcelYRegistrar;

// Construye el nombre exacto: ALBARAN JH2803020-MAD10045-CR000643-04(_Repetido).xlsx
function construirNombreArchivoAlbaran(idObraRaw, crRaw, esResolicitud = false) {
    const rawObra = String(idObraRaw || '').trim();
    const tieneRepetidoEnObra = /_REPETIDO$/i.test(rawObra);
    const esRep = Boolean(esResolicitud || tieneRepetidoEnObra);

    // Quitamos el prefijo entre paréntesis ej: (147º) y el sufijo _REPETIDO para limpiar el ID de Obra
    const obraLimpia = rawObra
        .replace(/^\([^)]+\)\s*/, '')
        .replace(/_REPETIDO$/i, '')
        .trim()
        .toUpperCase();

    // Limpiamos el CR y Lateral por si traía el ID de obra delante
    let crLimpio = String(crRaw || '').trim().toUpperCase();
    if (obraLimpia && crLimpio.startsWith(obraLimpia)) {
        crLimpio = crLimpio.slice(obraLimpia.length).replace(/^[-_\s/]+/, '');
    }

    let nombreBase = `ALBARAN ${obraLimpia}`;
    if (crLimpio) {
        nombreBase += `-${crLimpio}`;
    }
    if (esRep) {
        nombreBase += `_Repetido`;
    }

    // Reemplazamos caracteres prohibidos por Windows en nombres de archivo (/ \ : * ? " < > |)
    return nombreBase.replace(/[\\/:*?"<>|]/g, '-') + '.xlsx';
}

async function reGenerarExcelAlbaran(id) {
    const alb = albaranes.find(a => a.id === id);
    if(!alb) return;
    
    mostrarToast('⏳ Descargando Excel V16 actualizado...');
    
    const lineasBd = new Map();
    const mats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && (parseFloat(m.cantidad) || 0) > 0);
    const cabs = cables.filter(c => c.idAlbaranAsociado === id && (parseFloat(c.metros) || 0) > 0);
    const subs = subconductos.filter(s => s.idAlbaranAsociado === id && (parseFloat(s.metros) || 0) > 0);
    
    [...mats, ...cabs, ...subs].forEach(m => {
        let desc = m.descripcion || m.tipoCable || m.tipoSubconducto;
        let cant = parseFloat(m.cantidad !== undefined ? m.cantidad : m.metros) || 0;
        if (cant <= 0) return;
        let match = DICCIONARIO_CODIGOS.find(d => d.desc.toLowerCase() === desc.toLowerCase());
        let cod = match ? match.cod : 'S/N';
        
        const key = cod + '|' + desc.toLowerCase();
        if(lineasBd.has(key)) lineasBd.get(key).cantidad += cant;
        else lineasBd.set(key, { codigo: cod, descripcion: desc, cantidad: cant });
    });

    if (lineasBd.size === 0) return mostrarToast('❌ No hay materiales con unidades en este albarán.');

    try {
        const workbook = new ExcelJS.Workbook(); const sheet = workbook.addWorksheet('ALBARAN');
        
        sheet.pageSetup = { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 1, blackAndWhite: true, horizontalCentered: true, verticalCentered: true, margins: { left: 0.25, right: 0.25, top: 0.5, bottom: 0.5, header: 0.3, footer: 0.3 } };
        sheet.columns = [{ width: 19.14 }, { width: 24.71 }, { width: 25.00 }, { width: 66.43 }, { width: 10.14 }];
        
        const borderAll = { top: {style:'thin'}, left: {style:'thin'}, bottom: {style:'thin'}, right: {style:'thin'} }; 
        const borderOuter = { top: {style:'medium'}, left: {style:'medium'}, bottom: {style:'medium'}, right: {style:'medium'} };
        const fontTitle = { name: 'Arial', size: 20, bold: true, underline: 'single' }; 
        const fontHeader = { name: 'Times New Roman', size: 10, bold: true }; 
        const fontHeaderB6 = { name: 'Times New Roman', size: 12, bold: true };
        const fontData = { name: 'Arial', size: 10 }; 
        const fontTableHeader = { name: 'Times New Roman', size: 12, bold: true };
        const alignCenter = { vertical: 'center', horizontal: 'center' }; 
        const alignLeft = { vertical: 'center', horizontal: 'left' }; 
        const fillGris = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFA6A6A6' } };

        sheet.getRow(1).height = 45; 
        try {
            if (alb.empresa === 'Elecnor') {
                const b64_O = (await urlToBase64('O+.jpg')) || (await urlToBase64('O+.png'));
                const b64_Elec = (await urlToBase64('ELECNOR.jpg')) || (await urlToBase64('ELECNOR.png'));
                if (b64_O) { const extO = b64_O.includes('image/png') ? 'png' : 'jpeg'; const imgId1 = workbook.addImage({ base64: b64_O, extension: extO }); sheet.addImage(imgId1, { tl: { col: 1.2, row: 0.1 }, ext: { width: 150, height: 40 } }); }
                if (b64_Elec) { const extE = b64_Elec.includes('image/png') ? 'png' : 'jpeg'; const imgId2 = workbook.addImage({ base64: b64_Elec, extension: extE }); sheet.addImage(imgId2, { tl: { col: 2.5, row: 0 }, ext: { width: 220, height: 60 } }); }
            } else if (alb.empresa === 'Zener') {
                const b64_O = (await urlToBase64('O+.jpg')) || (await urlToBase64('O+.png'));
                const b64_Zen = (await urlToBase64('ZENER.png')) || (await urlToBase64('ZENER.jpg'));
                if (b64_O) { const extO = b64_O.includes('image/png') ? 'png' : 'jpeg'; const imgIdO = workbook.addImage({ base64: b64_O, extension: extO }); sheet.addImage(imgIdO, { tl: { col: 1.2, row: 0.1 }, ext: { width: 150, height: 40 } }); }
                if (b64_Zen) { const extZ = b64_Zen.includes('image/png') ? 'png' : 'jpeg'; const imgIdZ = workbook.addImage({ base64: b64_Zen, extension: extZ }); sheet.addImage(imgIdZ, { tl: { col: 2.5, row: 0.05 }, ext: { width: 220, height: 50 } }); }
            }
        } catch (e) { console.error('Error cargando logos:', e); }

        sheet.getRow(4).height = 13.5; sheet.getRow(5).height = 36.75;
        
        // Si el modal Editar está abierto, leemos directamente las casillas en pantalla y guardamos en Firebase
        if (document.getElementById('modalEditarAlbaran')?.classList.contains('active')) {
            const valObra = document.getElementById('editIdObra')?.value?.trim();
            const valFecha = document.getElementById('editFecha')?.value;
            const valJefe = document.getElementById('editJefeObra')?.value?.trim();
            const valCuenta = document.getElementById('editCuentaCargo')?.value?.trim();
            const valCr = document.getElementById('editCrLateral')?.value?.trim();
            const valPob = document.getElementById('editPoblacion')?.value?.trim();
            const valNum = document.getElementById('editNAlbaran')?.value?.trim();
            const valEmpId = document.getElementById('editIdEmpresa')?.value?.trim();
            const valCon = document.getElementById('editContrata')?.value?.trim();

            if (valObra) alb.idObra = valObra.toUpperCase();
            if (valFecha) alb.fecha = valFecha;
            if (valJefe) alb.jefeObra = valJefe.toUpperCase();
            if (valCuenta) alb.cuentaCargo = valCuenta;
            if (valCr !== undefined && valCr !== '') alb.crLateral = valCr.toUpperCase();
            if (valPob !== undefined && valPob !== '') alb.poblacion = valPob.toUpperCase();
            if (valNum !== undefined && valNum !== '') alb.nAlbaran = valNum;
            if (valEmpId !== undefined && valEmpId !== '') alb.idEmpresa = valEmpId.toUpperCase();
            if (valCon !== undefined && valCon !== '') alb.contrata = valCon.toUpperCase();
            guardarTodosLosDatos();
        }

        const matchPrefijo = String(alb.idObra || '').match(/^\(([^)]+)\)/);
        const idEmpresaReal = alb.idEmpresa || (matchPrefijo ? matchPrefijo[1] : '134º');

        sheet.mergeCells('A5:D5'); const titleCell = sheet.getCell('A5'); titleCell.value = 'CONTROL SALIDAS MATERIAL MASORANGE 509 PLANTA'; titleCell.font = fontTitle; titleCell.alignment = alignCenter; titleCell.border = borderOuter;
        sheet.getCell('E4').value = idEmpresaReal; sheet.getCell('E4').font = { name: 'Arial', size: 10, bold: true }; sheet.getCell('E4').alignment = alignCenter; sheet.getCell('E4').border = borderOuter;
        sheet.getCell('E5').value = 'V16'; sheet.getCell('E5').font = { name: 'Times New Roman', size: 14, bold: true, underline: 'single' }; sheet.getCell('E5').alignment = alignCenter; sheet.getCell('E5').border = borderOuter;
        
        sheet.getRow(6).height = 21.75; sheet.getRow(7).height = 20.25; sheet.getRow(8).height = 20.25; sheet.getRow(9).height = 20.45;

        let fechaExcel = alb.fecha || '';
        if (fechaExcel.includes('-')) { const p = fechaExcel.split('-'); fechaExcel = `${p[2]}/${p[1]}/${p[0]}`; }
        
        const obraBase = String(alb.idObra || '').replace(/^\([^)]+\)\s*/, '').replace(/_REPETIDO$/i, '').trim().toUpperCase();
        let crLimpio = String(alb.crLateral || '').trim().toUpperCase();
        if (alb.idObra && crLimpio.startsWith(String(alb.idObra).toUpperCase())) {
            crLimpio = crLimpio.slice(String(alb.idObra).length).replace(/^[-_\s/]+/, '');
        } else if (obraBase && crLimpio.startsWith(obraBase)) {
            crLimpio = crLimpio.slice(obraBase.length).replace(/^[-_\s/]+/, '');
        }

        const cabecerasInfo = [
            [6, 'ID OBRA', String(alb.idObra || ''), 'CR Y LATERAL:', crLimpio],
            [7, 'POBLACION', String(alb.poblacion || ''), 'FECHA:', String(fechaExcel)],
            [8, 'ENCARGADO', String(alb.jefeObra || ''), 'N ALBARAN', String(alb.nAlbaran || '')],
            [9, 'CONTRATA', String(alb.contrata || 'REDES CARRERAS S.L.'), 'CUENTA DE CARGO', String(alb.cuentaCargo || '')]
        ];
        cabecerasInfo.forEach(([rNum, lbl1, val1, lbl2, val2]) => {
            const cA = sheet.getCell(`A${rNum}`); cA.value = lbl1; cA.font = fontHeader; cA.alignment = alignCenter; cA.border = borderOuter;
            const cB = sheet.getCell(`B${rNum}`); cB.value = val1; cB.font = rNum === 6 ? fontHeaderB6 : fontHeader; cB.alignment = alignLeft; cB.border = borderOuter;
            const cC = sheet.getCell(`C${rNum}`); cC.value = lbl2; cC.font = fontHeader; cC.alignment = alignCenter; cC.border = borderOuter;
            const cD = sheet.getCell(`D${rNum}`); cD.value = val2; cD.font = fontHeader; cD.alignment = alignCenter; cD.border = borderOuter;
            const cE = sheet.getCell(`E${rNum}`); cE.border = borderOuter;
            sheet.mergeCells(`D${rNum}:E${rNum}`);
        });

        sheet.getRow(10).height = 10;
        sheet.autoFilter = 'A11:E11';

        sheet.getRow(11).height = 15.75;
        sheet.mergeCells('B11:D11');
        ['A', 'B', 'C', 'D', 'E'].forEach(col => {
            sheet.getCell(`${col}11`).fill = fillGris;
            sheet.getCell(`${col}11`).border = borderAll;
            sheet.getCell(`${col}11`).font = fontTableHeader;
        });
        sheet.getCell('A11').value = 'CODIGO'; sheet.getCell('A11').alignment = alignLeft;
        sheet.getCell('B11').value = 'DESCRIPCION'; sheet.getCell('B11').alignment = alignLeft;
        sheet.getCell('E11').value = 'Uds/mts'; sheet.getCell('E11').alignment = alignCenter;

        for(let r = 12; r <= 226; r++) { 
            const rowEx = sheet.getRow(r);
            rowEx.height = 20.1;

            const itemCatalogo = DICCIONARIO_CODIGOS.find(d => d.row === r);
            let cod = '', desc = '', qty = '';
            let hidden = true;

            if (itemCatalogo) {
                cod = itemCatalogo.cod === 'S/N' ? '' : itemCatalogo.cod;
                desc = itemCatalogo.desc;
                
                const key = itemCatalogo.cod + '|' + itemCatalogo.desc.toLowerCase();
                if(lineasBd.has(key)) {
                    qty = lineasBd.get(key).cantidad;
                    lineasBd.delete(key);
                    if(qty > 0) hidden = false;
                }

                // PINTAR CELDAS A..E EN GRIS ANTES DE COMBINAR B..D
                if (itemCatalogo.tipo === 'cabecera' || r === 53 || r === 158) {
                    const fontCabecera = { name: 'Arial', size: 10, bold: true, underline: 'single' };
                    sheet.getCell(`A${r}`).value = cod;
                    sheet.getCell(`B${r}`).value = desc;
                    sheet.getCell(`E${r}`).value = '.';
                    ['A', 'B', 'C', 'D', 'E'].forEach(col => {
                        const c = sheet.getCell(`${col}${r}`);
                        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFA6A6A6' } };
                        c.border = { ...borderAll };
                        c.font = { ...fontCabecera };
                        c.alignment = col === 'E' ? { ...alignCenter } : { ...alignLeft };
                    });
                    sheet.mergeCells(`B${r}:D${r}`);
                    rowEx.hidden = false; 
                    continue; 
                }
            }
            
            rowEx.hidden = hidden; 
            sheet.getCell(`A${r}`).value = cod; sheet.getCell(`A${r}`).font = fontData; sheet.getCell(`A${r}`).alignment = alignLeft; sheet.getCell(`A${r}`).border = borderAll;
            sheet.mergeCells(`B${r}:D${r}`); sheet.getCell(`B${r}`).value = desc; sheet.getCell(`B${r}`).font = fontData; sheet.getCell(`B${r}`).alignment = alignLeft; sheet.getCell(`B${r}`).border = borderAll;
            sheet.getCell(`E${r}`).value = qty === 0 ? '' : qty; sheet.getCell(`E${r}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`E${r}`).alignment = alignCenter; sheet.getCell(`E${r}`).border = borderAll;
        }

        let extraRow = 232;
        lineasBd.forEach(lin => {
            if (lin.cantidad > 0) {
                const rowEx = sheet.getRow(extraRow); rowEx.height = 20.1;
                sheet.getCell(`A${extraRow}`).value = lin.codigo; sheet.getCell(`A${extraRow}`).font = fontData; sheet.getCell(`A${extraRow}`).alignment = alignLeft; sheet.getCell(`A${extraRow}`).border = borderAll;
                sheet.mergeCells(`B${extraRow}:D${extraRow}`); sheet.getCell(`B${extraRow}`).value = lin.descripcion.toUpperCase(); sheet.getCell(`B${extraRow}`).font = fontData; sheet.getCell(`B${extraRow}`).alignment = alignLeft; sheet.getCell(`B${extraRow}`).border = borderAll;
                sheet.getCell(`E${extraRow}`).value = lin.cantidad; sheet.getCell(`E${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll;
                extraRow++;
            }
        });

        extraRow += 1; 
        sheet.getRow(extraRow).height = 24.0;
        sheet.getCell(`A${extraRow}`).value = 'NOMBRE/FIRMA/DNI'; sheet.getCell(`A${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`A${extraRow}`).border = borderOuter; sheet.getCell(`A${extraRow}`).alignment = alignLeft;
        sheet.mergeCells(`B${extraRow}:D${extraRow}`); sheet.getCell(`B${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll; extraRow++;
        
        sheet.getRow(extraRow).height = 16.9;
        sheet.mergeCells(`A${extraRow}:B${extraRow}`); sheet.getCell(`A${extraRow}`).value = 'FIRMA AUTORIZADO POR ENCARGADO'; sheet.getCell(`A${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`A${extraRow}`).alignment = alignCenter; sheet.getCell(`A${extraRow}`).border = borderOuter;
        sheet.getCell(`C${extraRow}`).value = 'FIRMA ALMACEN Y FECHA'; sheet.getCell(`C${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`C${extraRow}`).alignment = alignCenter; sheet.getCell(`C${extraRow}`).border = borderOuter;
        sheet.getCell(`D${extraRow}`).value = 'FIRMA Y NOMBRE RECEPTOR'; sheet.getCell(`D${extraRow}`).font = { name: 'Arial', size: 10, bold: true }; sheet.getCell(`D${extraRow}`).alignment = alignCenter; sheet.getCell(`D${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll; extraRow++;
        
        sheet.getRow(extraRow).height = 57.75;
        sheet.mergeCells(`A${extraRow}:B${extraRow}`); sheet.getCell(`A${extraRow}`).border = borderOuter; sheet.getCell(`C${extraRow}`).border = borderOuter; sheet.getCell(`D${extraRow}`).border = borderOuter;
        sheet.getCell(`E${extraRow}`).value = '.'; sheet.getCell(`E${extraRow}`).alignment = alignCenter; sheet.getCell(`E${extraRow}`).border = borderAll;

        const esResolicitud = Boolean(alb.isBackorder || String(alb.id || '').endsWith('-RE') || /_REPETIDO$/i.test(String(alb.idObra || '')));
        const nombreArchivoReDescarga = construirNombreArchivoAlbaran(alb.idObra, crLimpio, esResolicitud);
        const buffer = await workbook.xlsx.writeBuffer(); const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }); saveAs(blob, nombreArchivoReDescarga);
        mostrarToast('✅ Excel V16 re-descargado exitosamente');
    } catch(e) { console.error(e); mostrarToast('❌ Error re-generando Excel.'); }
}
window.reGenerarExcelAlbaran = reGenerarExcelAlbaran;

// ===== EDICIÓN COMPLETA DE ALBARÁN + SUS MATERIALES Y CANTIDADES =====
function renderFilaEdicionMaterial(cod, desc, cant) {
    const safeDesc = String(desc).replace(/"/g, '&quot;');
    const safeCod = String(cod || 'S/N').replace(/"/g, '&quot;');
    return `
        <tr class="edit-mat-row" style="border-bottom: 1px solid #eee;">
            <td style="padding: 6px; font-family: monospace; font-size: 12px; color: var(--text-secondary); width: 22%;">
                <input type="hidden" class="edit-mat-cod" value="${safeCod}">
                ${safeCod}
            </td>
            <td style="padding: 6px; font-size: 12px; font-weight: 500;">
                <input type="hidden" class="edit-mat-desc" value="${safeDesc}">
                ${desc}
            </td>
            <td style="padding: 6px; width: 90px; text-align: center;">
                <input type="number" class="edit-mat-qty catalogo-input" min="0" step="1" value="${cant}" oninput="this.value = this.value.replace(/[^0-9]/g, '')" style="width: 70px; text-align: center; padding: 4px;">
            </td>
            <td style="padding: 6px; width: 40px; text-align: center;">
                <button type="button" class="btn btn-secondary" style="padding: 4px 8px; font-size: 12px;" onclick="this.closest('tr').remove()" title="Quitar material">🗑️</button>
            </td>
        </tr>
    `;
}

function abrirModalEditarAlbaran(id) {
    albaranSeleccionado = albaranes.find(a => a.id === id);
    if (!albaranSeleccionado) return;
    
    document.getElementById('editIdAlbaran').value = albaranSeleccionado.id;
    document.getElementById('editEmpresa').value = albaranSeleccionado.empresa || '';
    document.getElementById('editIdObra').value = albaranSeleccionado.idObra || '';
    document.getElementById('editFecha').value = albaranSeleccionado.fecha || '';
    document.getElementById('editCuentaCargo').value = albaranSeleccionado.cuentaCargo || '';
    document.getElementById('editTipoInstalacion').value = albaranSeleccionado.tipoInstalacion || '';
    document.getElementById('editJefeObra').value = albaranSeleccionado.jefeObra || '';
    document.getElementById('editObservaciones').value = albaranSeleccionado.observaciones || '';
    
    const formEl = document.getElementById('formEditarAlbaran');
    const actionsEl = formEl.querySelector('.form-actions');
    const parentActions = actionsEl ? actionsEl.parentNode : formEl;

    // Crear casillas de datos del Excel (CR y Lateral, Población, Nº Albarán, Nº Cabecera y Contrata) sin romper el DOM
    let extraFieldsDiv = document.getElementById('camposExtraExcelEdit');
    if (!extraFieldsDiv) {
        extraFieldsDiv = document.createElement('div');
        extraFieldsDiv.id = 'camposExtraExcelEdit';
        extraFieldsDiv.style.display = 'grid';
        extraFieldsDiv.style.gridTemplateColumns = '1fr 1fr';
        extraFieldsDiv.style.gap = '10px';
        extraFieldsDiv.style.marginBottom = '12px';
        extraFieldsDiv.innerHTML = `
            <div class="form-group" style="margin-bottom:0;">
                <label>CR y Lateral</label>
                <input type="text" id="editCrLateral" placeholder="Ej: MAD10052-CR004901-02">
            </div>
            <div class="form-group" style="margin-bottom:0;">
                <label>Población</label>
                <input type="text" id="editPoblacion" placeholder="Ej: MADRID">
            </div>
            <div class="form-group" style="margin-bottom:0;">
                <label>Nº de Albarán</label>
                <input type="text" id="editNAlbaran" placeholder="Ej: 1º">
            </div>
            <div class="form-group" style="margin-bottom:0;">
                <label>Nº Cabecera (E4)</label>
                <input type="text" id="editIdEmpresa" placeholder="Ej: 110º o 238º">
            </div>
            <div class="form-group" style="grid-column: span 2; margin-bottom:0;">
                <label>Contrata</label>
                <input type="text" id="editContrata" placeholder="REDES CARRERAS S.L.">
            </div>
        `;
        const obsGroup = document.getElementById('editObservaciones')?.closest('.form-group');
        if (obsGroup && obsGroup.parentNode) {
            obsGroup.parentNode.insertBefore(extraFieldsDiv, obsGroup);
        } else if (actionsEl) {
            parentActions.insertBefore(extraFieldsDiv, actionsEl);
        } else {
            formEl.prepend(extraFieldsDiv);
        }
    }

    const matchPref = String(albaranSeleccionado.idObra || '').match(/^\(([^)]+)\)/);
    const obraBaseEdit = String(albaranSeleccionado.idObra || '').replace(/^\([^)]+\)\s*/, '').trim().toUpperCase();
    let crEditLimpio = String(albaranSeleccionado.crLateral || '').trim();
    if (obraBaseEdit && crEditLimpio.toUpperCase().startsWith(obraBaseEdit)) {
        crEditLimpio = crEditLimpio.slice(obraBaseEdit.length).replace(/^[-_\s/]+/, '');
    }
    document.getElementById('editCrLateral').value = crEditLimpio;
    document.getElementById('editPoblacion').value = albaranSeleccionado.poblacion || '';
    document.getElementById('editNAlbaran').value = albaranSeleccionado.nAlbaran || '';
    document.getElementById('editIdEmpresa').value = albaranSeleccionado.idEmpresa || (matchPref ? matchPref[1] : '134º');
    document.getElementById('editContrata').value = albaranSeleccionado.contrata || 'REDES CARRERAS S.L.';

    // Contenedor de edición de materiales del albarán
    let matContainer = document.getElementById('editarMaterialesAlbaranContainer');
    if (!matContainer) {
        matContainer = document.createElement('div');
        matContainer.id = 'editarMaterialesAlbaranContainer';
        matContainer.style.marginTop = '16px';
        matContainer.style.padding = '12px';
        matContainer.style.background = 'var(--bg-system)';
        matContainer.style.borderRadius = '10px';
        matContainer.style.border = '1px solid #E5E5EA';
        if (actionsEl) parentActions.insertBefore(matContainer, actionsEl);
        else formEl.appendChild(matContainer);
    }

    // Recopilar materiales actuales de este albarán (> 0)
    const itemsMap = new Map();
    const mats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && (parseFloat(m.cantidad) || 0) > 0);
    const cabs = cables.filter(c => c.idAlbaranAsociado === id && (parseFloat(c.metros) || 0) > 0);
    const subs = subconductos.filter(s => s.idAlbaranAsociado === id && (parseFloat(s.metros) || 0) > 0);

    [...cabs, ...subs, ...mats].forEach(item => {
        const desc = item.descripcion || item.tipoCable || item.tipoSubconducto;
        const cant = parseInt(item.cantidad !== undefined ? item.cantidad : item.metros) || 0;
        if (cant <= 0) return;
        const match = DICCIONARIO_CODIGOS.find(d => d.desc.toLowerCase() === desc.toLowerCase());
        const cod = match ? match.cod : 'S/N';
        const key = cod + '|' + desc.toLowerCase();
        if (itemsMap.has(key)) itemsMap.get(key).cant += cant;
        else itemsMap.set(key, { cod, desc: match ? match.desc : desc, cant, row: match ? match.row : 9999 });
    });

    const itemsOrdenados = Array.from(itemsMap.values()).sort((a, b) => a.row - b.row);
    const filasHtml = itemsOrdenados.map(it => renderFilaEdicionMaterial(it.cod, it.desc, it.cant)).join('');

    const opcionesCatalogo = DICCIONARIO_CODIGOS
        .filter(d => d.tipo !== 'cabecera')
        .map(d => `<option value="${d.row}">${d.cod} - ${d.desc}</option>`)
        .join('');

    matContainer.innerHTML = `
        <h4 style="margin: 0 0 10px 0; font-size: 14px; color: var(--text-primary);">📦 Materiales del Albarán (Editar o Añadir)</h4>
        <div style="max-height: 240px; overflow-y: auto; background: #fff; border-radius: 8px; border: 1px solid #ddd; margin-bottom: 12px;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #f0f0f5; font-size: 11px; text-align: left;">
                        <th style="padding: 6px;">CÓD.</th>
                        <th style="padding: 6px;">DESCRIPCIÓN</th>
                        <th style="padding: 6px; text-align: center;">UDS/MTS</th>
                        <th style="padding: 6px;"></th>
                    </tr>
                </thead>
                <tbody id="tablaEditarMaterialesBody">
                    ${filasHtml}
                </tbody>
            </table>
        </div>
        <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px dashed #bbb;">
            <label style="font-size: 12px; font-weight: 600; display: block; margin-bottom: 6px;">➕ Añadir material del catálogo V16:</label>
            <input type="text" id="filtroSelectEditMat" placeholder="🔍 Filtrar catálogo por código o nombre..." oninput="filtrarOpcionesNuevoMatAlbaran()" style="width: 100%; padding: 6px 8px; margin-bottom: 6px; border: 1px solid #ccc; border-radius: 6px; font-size: 12px;">
            <div style="display: flex; gap: 6px; align-items: center;">
                <select id="selectNuevoMatAlbaran" style="flex: 1; padding: 6px; border: 1px solid #ccc; border-radius: 6px; font-size: 12px; max-width: 70%;">
                    ${opcionesCatalogo}
                </select>
                <input type="number" id="cantNuevoMatAlbaran" min="1" step="1" value="1" oninput="this.value = this.value.replace(/[^0-9]/g, '')" style="width: 65px; padding: 6px; border: 1px solid #ccc; border-radius: 6px; text-align: center;">
                <button type="button" class="btn btn-info" style="padding: 6px 10px; font-size: 12px;" onclick="agregarMaterialEnEdicionAlbaran()">Añadir</button>
            </div>
        </div>
    `;

    let container = document.getElementById('descargarDeNuevoContainer');
    if(!container) {
        container = document.createElement('div');
        container.id = 'descargarDeNuevoContainer';
        container.style.marginTop = "12px";
        if (actionsEl) parentActions.insertBefore(container, actionsEl);
        else formEl.appendChild(container);
    }
    container.innerHTML = `<button type="button" class="btn btn-info w-100" onclick="reGenerarExcelAlbaran('${id}')">⬇️ Volver a Descargar Excel V16 Actualizado</button>`;
    
    document.getElementById('modalEditarAlbaran').classList.add('active');
}
window.abrirModalEditarAlbaran = abrirModalEditarAlbaran;

function filtrarOpcionesNuevoMatAlbaran() {
    const q = (document.getElementById('filtroSelectEditMat')?.value || '').toLowerCase();
    const sel = document.getElementById('selectNuevoMatAlbaran');
    if (!sel) return;
    sel.innerHTML = DICCIONARIO_CODIGOS
        .filter(d => d.tipo !== 'cabecera' && (d.cod.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q)))
        .map(d => `<option value="${d.row}">${d.cod} - ${d.desc}</option>`)
        .join('');
}
window.filtrarOpcionesNuevoMatAlbaran = filtrarOpcionesNuevoMatAlbaran;

function agregarMaterialEnEdicionAlbaran() {
    const sel = document.getElementById('selectNuevoMatAlbaran');
    const qtyInput = document.getElementById('cantNuevoMatAlbaran');
    if (!sel || sel.value === '') return;
    const item = DICCIONARIO_CODIGOS.find(d => d.row === parseInt(sel.value));
    const cant = parseInt(qtyInput.value) || 0;
    if (!item || cant <= 0) return mostrarToast('❌ Indica una cantidad válida mayor a 0');

    const tbody = document.getElementById('tablaEditarMaterialesBody');
    let sumado = false;
    tbody.querySelectorAll('.edit-mat-row').forEach(tr => {
        const descExistente = tr.querySelector('.edit-mat-desc').value;
        const codExistente = tr.querySelector('.edit-mat-cod').value;
        if (codExistente === item.cod && descExistente.toLowerCase() === item.desc.toLowerCase()) {
            const qEl = tr.querySelector('.edit-mat-qty');
            qEl.value = (parseInt(qEl.value) || 0) + cant;
            sumado = true;
        }
    });

    if (!sumado) {
        tbody.insertAdjacentHTML('beforeend', renderFilaEdicionMaterial(item.cod, item.desc, cant));
    }
    qtyInput.value = 1;
    mostrarToast(`➕ Material preparado (${cant} uds). Pulsa Guardar para aplicar.`);
}
window.agregarMaterialEnEdicionAlbaran = agregarMaterialEnEdicionAlbaran;

function guardarEdicionAlbaran(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const idAlbaran = formData.get('idAlbaran');
    const albaran = albaranes.find(a => a.id === idAlbaran);
    if (!albaran) return;

    // Leer todas las filas editadas de materiales
    const nuevasLineas = [];
    document.querySelectorAll('#tablaEditarMaterialesBody .edit-mat-row').forEach(tr => {
        const cod = tr.querySelector('.edit-mat-cod').value || 'S/N';
        const desc = tr.querySelector('.edit-mat-desc').value;
        const cant = parseInt(tr.querySelector('.edit-mat-qty').value) || 0;
        if (cant > 0 && desc) {
            const match = DICCIONARIO_CODIGOS.find(d => d.desc.toLowerCase() === desc.toLowerCase());
            let tipo = match ? match.tipo : 'material';
            if (!match) {
                const dl = desc.toLowerCase();
                if (dl.includes('cable') && !dl.includes('acero')) tipo = 'cable';
                else if (dl.includes('subconducto') || dl.includes('monotubo')) tipo = 'subconducto';
            }
            nuevasLineas.push({
                cod: match ? match.cod : cod,
                desc: desc.toUpperCase(),
                cant: cant,
                tipo: tipo,
                row: match ? match.row : 9999
            });
        }
    });

    if (nuevasLineas.length === 0) {
        return mostrarToast('❌ El albarán debe tener al menos un material con cantidad mayor a 0.');
    }

    nuevasLineas.sort((a, b) => a.row - b.row);

    const archivoInput = document.getElementById('editArchivoAlbaran')?.files[0];
    if (archivoInput) {
        const isExcel = archivoInput.name.toLowerCase().match(/\.(xlsx|xls)$/i);
        const reader = new FileReader();
        reader.onload = function(ev) {
            const b64 = ev.target.result;
            let archivoInfo = { nombre: archivoInput.name, tipo: archivoInput.type, tamaño: archivoInput.size };
            if (isExcel) {
                const extraccion = generarTablaHtmlYMaterialesDesdeBase64(b64);
                archivoInfo.tablaHtml = extraccion.html;
                finalizarEdicionAlbaran(formData, idAlbaran, albaran, archivoInfo, nuevasLineas);
            } else {
                if (archivoInput.size > 1536000) return mostrarToast('❌ El PDF es muy pesado (Max 1.5MB).');
                archivoInfo.base64 = b64;
                finalizarEdicionAlbaran(formData, idAlbaran, albaran, archivoInfo, nuevasLineas);
            }
        };
        reader.readAsDataURL(archivoInput);
    } else {
        // Reconstruimos también la tablaHtml de vista previa con las nuevas cantidades
        let tablaHtmlStr = '<table class="table-preview" style="width:100%; border-collapse:collapse; font-size:12px;"><tr><th style="background:#B0B0B0; border:1px solid #ccc; text-align:left; color:black;">CODIGO</th><th style="background:#B0B0B0; border:1px solid #ccc; text-align:left; color:black;">DESCRIPCION</th><th style="background:#B0B0B0; border:1px solid #ccc; text-align:center; color:black;">Uds/mts</th></tr>';
        nuevasLineas.forEach(lin => {
            tablaHtmlStr += `<tr><td style="padding:4px; border:1px solid #ccc;">${lin.cod}</td><td style="padding:4px; border:1px solid #ccc;">${lin.desc}</td><td style="padding:4px; border:1px solid #ccc; text-align:center; font-weight:bold;">${lin.cant}</td></tr>`;
        });
        tablaHtmlStr += '</table>';

        let archivoActualizado = albaran.archivo ? { ...albaran.archivo, tablaHtml: tablaHtmlStr } : {
            nombre: `ALBARAN_SALIDAS_${formData.get('empresa')}_${formData.get('idObra')}.xlsx`,
            tipo: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            tamaño: 0,
            tablaHtml: tablaHtmlStr,
            base64: null
        };
        finalizarEdicionAlbaran(formData, idAlbaran, albaran, archivoActualizado, nuevasLineas);
    }
}

function generarTablaHtmlYMaterialesDesdeBase64(b64) {
    try {
        const wb = XLSX.read(b64.split(',')[1], { type: 'base64' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
        if (jsonData.length === 0) return { html: '<p>El Excel está vacío.</p>', materiales: [] };

        let headerRowIdx = -1; let qtyColIdx = -1; let descColIdx = -1;
        for (let i = 0; i < Math.min(20, jsonData.length); i++) {
            let tempQtyIdx = -1; let tempDescIdx = -1;
            for (let j = 0; j < jsonData[i].length; j++) {
                const cell = String(jsonData[i][j]).toLowerCase().trim();
                if (cell === 'uds' || cell === 'cant' || cell === 'cantidad' || cell === 'mts' || cell.includes('uds/mts') || cell === 'uds.') tempQtyIdx = j;
                if (cell.includes('descrip') || cell.includes('artículo') || cell.includes('articulo') || cell.includes('concepto') || cell === 'material') tempDescIdx = j;
            }
            if (tempQtyIdx !== -1 && tempDescIdx !== -1) { qtyColIdx = tempQtyIdx; descColIdx = tempDescIdx; headerRowIdx = i; break; }
        }

        let filteredData = []; let materialesExtraidos = [];
        if (headerRowIdx !== -1 && qtyColIdx !== -1) {
            filteredData = jsonData.slice(0, headerRowIdx + 1);
            for (let i = headerRowIdx + 1; i < jsonData.length; i++) {
                const row = jsonData[i];
                const qtyVal = parseFloat(row[qtyColIdx]);
                if (!isNaN(qtyVal) && qtyVal > 0) {
                    filteredData.push(row);
                    if (descColIdx !== -1) {
                        const descVal = String(row[descColIdx]).trim();
                        if (descVal !== '') materialesExtraidos.push({ descripcion: descVal, cantidad: qtyVal });
                    }
                }
            }
        } else {
            filteredData = jsonData.filter(row => row.some(cell => String(cell).trim() !== ''));
        }

        let html = '<table class="table-preview">';
        filteredData.forEach((row, i) => {
            html += '<tr>';
            row.forEach(cell => {
                const val = cell !== '' ? cell : '&nbsp;';
                if (i <= headerRowIdx && headerRowIdx !== -1) html += `<th>${val}</th>`;
                else html += `<td>${val}</td>`;
            });
            html += '</tr>';
        });
        html += '</table>';
        return { html: html, materiales: materialesExtraidos };
    } catch(e) {
        return { html: '<p style="color:var(--system-red);">❌ Error procesando el Excel.</p>', materiales: [] };
    }
}

function finalizarEdicionAlbaran(formData, idAlbaran, albaran, archivoInfo, nuevasLineas = []) {
    const emp = formData.get('empresa');
    albaran.empresa = emp; albaran.idObra = formData.get('idObra').toUpperCase(); albaran.fecha = formData.get('fecha');
    albaran.cuentaCargo = formData.get('cuentaCargo'); albaran.tipoInstalacion = formData.get('tipoInstalacion');
    albaran.jefeObra = formData.get('jefeObra').toUpperCase(); albaran.observaciones = formData.get('observaciones') || '';
    const elCr = document.getElementById('editCrLateral');
    const elPob = document.getElementById('editPoblacion');
    const elNum = document.getElementById('editNAlbaran');
    const elEmpId = document.getElementById('editIdEmpresa');
    const elCon = document.getElementById('editContrata');

    const obraSinPar = albaran.idObra.replace(/^\([^)]+\)\s*/, '').trim();
    let crGuardar = elCr ? elCr.value.trim().toUpperCase() : (albaran.crLateral || '');
    if (obraSinPar && crGuardar.startsWith(obraSinPar)) {
        crGuardar = crGuardar.slice(obraSinPar.length).replace(/^[-_\s/]+/, '');
    }
    albaran.crLateral = crGuardar;
    albaran.poblacion = elPob ? elPob.value.trim().toUpperCase() : (albaran.poblacion || '');
    albaran.nAlbaran = elNum ? elNum.value.trim() : (albaran.nAlbaran || '');
    albaran.idEmpresa = elEmpId && elEmpId.value.trim() ? elEmpId.value.trim().toUpperCase() : (albaran.idEmpresa || '134º');
    albaran.contrata = elCon && elCon.value.trim() ? elCon.value.trim().toUpperCase() : (albaran.contrata || 'REDES CARRERAS S.L.');
    if(archivoInfo) albaran.archivo = archivoInfo;

    const accionEstado = albaran.estado === 'pendiente' ? 'pendiente_recepcion' : 'entrada';

    // Borramos los registros anteriores vinculados a este albarán y grabamos las cantidades actualizadas
    cables = cables.filter(c => c.idAlbaranAsociado !== idAlbaran);
    subconductos = subconductos.filter(s => s.idAlbaranAsociado !== idAlbaran);
    materialesGenerales = materialesGenerales.filter(m => m.idAlbaranAsociado !== idAlbaran);

    nuevasLineas.forEach((lin, idx) => {
        if ((parseFloat(lin.cant) || 0) <= 0) return;
        const matId = `EDT-${Date.now().toString().slice(-6)}-${idx}`;
        const nombreCableOficial = normalizarNombreCableOficial(lin.desc);
        if (lin.tipo === 'cable' && nombreCableOficial) {
            cables.push({ id: matId, empresa: emp, tipoMaterial: 'cable', idObra: albaran.idObra, tipoCable: nombreCableOficial, metros: lin.cant, accion: accionEstado, fecha: albaran.fecha, observaciones: `Editado en Alb: ${idAlbaran}`, idAlbaranAsociado: idAlbaran });
        } else if (lin.tipo === 'subconducto') {
            subconductos.push({ id: matId, empresa: emp, tipoMaterial: 'subconducto', idObra: albaran.idObra, tipoSubconducto: lin.desc, metros: lin.cant, accion: accionEstado, fecha: albaran.fecha, observaciones: `Editado en Alb: ${idAlbaran}`, idAlbaranAsociado: idAlbaran, solicitado: false });
        } else {
            materialesGenerales.push({ id: matId, empresa: emp, tipoMaterial: 'general', idObra: albaran.idObra, descripcion: lin.desc, cantidad: lin.cant, accion: accionEstado, fecha: albaran.fecha, observaciones: `Editado en Alb: ${idAlbaran}`, idAlbaranAsociado: idAlbaran });
        }
    });

    guardarTodosLosDatos(); cerrarTodosLosModales(); 
    mostrarToast('✅ Albarán y cantidades actualizados en Stock y Reportes');
}


// Extrae la nota libre si existe dentro del texto de materialFaltante
function extraerNotaLibreFaltante(textoFaltante) {
    if (!textoFaltante) return '';
    const partes = String(textoFaltante).split(' | ');
    const notas = partes
        .filter(p => p.trim().toLowerCase().startsWith('nota:'))
        .map(p => p.trim().replace(/^nota:\s*/i, '').trim());
    return notas.join(' - ');
}

// Renderiza el bloque visual limpio y estructurado para las tarjetas con material faltante
function renderizarBloqueFaltantesOrdenado(alb) {
    const id = alb.id;
    const pendCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
    const pendSubs = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
    const pendMats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);

    const recCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'entrada');
    const recSubs = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'entrada');
    const recMats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'entrada');

    const filas = [];

    pendCables.forEach(c => {
        const faltan = parseFloat(c.metros) || 0;
        const rec = recCables.filter(r => r.id === `${c.id}-REC` || (r.tipoCable === c.tipoCable && r.id !== c.id)).reduce((acc, r) => acc + (parseFloat(r.metros) || 0), 0);
        const total = faltan + rec;
        filas.push({ icono: '🔌', nombre: c.tipoCable, faltan, rec, total, unidad: 'm' });
    });

    pendSubs.forEach(s => {
        const faltan = parseFloat(s.metros) || 0;
        const rec = recSubs.filter(r => r.id === `${s.id}-REC` || (r.tipoSubconducto === s.tipoSubconducto && r.id !== s.id)).reduce((acc, r) => acc + (parseFloat(r.metros) || 0), 0);
        const total = faltan + rec;
        filas.push({ icono: '🛡️', nombre: s.tipoSubconducto, faltan, rec, total, unidad: 'm' });
    });

    pendMats.forEach(m => {
        const faltan = parseFloat(m.cantidad) || 0;
        const rec = recMats.filter(r => r.id === `${m.id}-REC` || (r.descripcion === m.descripcion && r.id !== m.id)).reduce((acc, r) => acc + (parseFloat(r.cantidad) || 0), 0);
        const total = faltan + rec;
        filas.push({ icono: '🛒', nombre: m.descripcion, faltan, rec, total, unidad: 'u' });
    });

    const notaLibre = extraerNotaLibreFaltante(alb.materialFaltante);

    let itemsHtml = '';
    if (filas.length > 0) {
        itemsHtml = filas.map(f => {
            const badgeTexto = f.rec > 0
                ? `Faltan ${f.faltan} de ${f.total} ${f.unidad}`
                : `Faltan ${f.faltan} ${f.unidad}`;
            const subRecibido = f.rec > 0
                ? `<div style="font-size:11px; color:#059669; font-weight:600; margin-top:3px;">✓ Entregados: ${f.rec} ${f.unidad}</div>`
                : '';

            return `
            <div style="background:#fff; border:1px solid rgba(255,59,48,0.18); border-left:3px solid var(--system-red); border-radius:8px; padding:8px 10px; display:flex; flex-direction:column; gap:4px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                    <span style="background:rgba(255,59,48,0.1); color:var(--system-red); font-weight:700; font-size:11px; padding:2px 8px; border-radius:6px; white-space:nowrap;">
                        ${f.icono} ${badgeTexto}
                    </span>
                    ${subRecibido}
                </div>
                <div style="font-size:12px; color:var(--text-primary); font-weight:500; line-height:1.35; word-break:break-word;">
                    ${f.nombre}
                </div>
            </div>`;
        }).join('');
    } else if (alb.materialFaltante) {
        // Respaldo limpio si era un albarán antiguo solo con texto libre separado por '|'
        const partes = String(alb.materialFaltante).split(' | ').filter(p => !p.trim().toLowerCase().startsWith('nota:'));
        itemsHtml = partes.map(p => `
            <div style="background:#fff; border:1px solid rgba(255,59,48,0.18); border-left:3px solid var(--system-red); border-radius:8px; padding:8px 10px; font-size:12px; color:var(--text-primary); line-height:1.35;">
                ${p}
            </div>
        `).join('');
    }

    return `
    <div style="margin-top:12px; background:rgba(255,59,48,0.04); border:1px solid rgba(255,59,48,0.2); border-radius:10px; padding:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.4px; color:var(--system-red);">
                ⚠️ Material Pendiente de Entrega (${filas.length || 1})
            </span>
        </div>
        <div style="display:flex; flex-direction:column; gap:6px;">
            ${itemsHtml}
        </div>
        ${notaLibre ? `<div style="margin-top:8px; padding-top:6px; border-top:1px dashed rgba(255,59,48,0.25); font-size:11.5px; color:var(--text-secondary);"><b>Nota:</b> ${notaLibre}</div>` : ''}
    </div>`;
}

// Abre un modal limpio para corregir cantidades faltantes (ajustando automáticamente el stock recibido)
function abrirModalEditarFaltantes(id) {
    const alb = albaranes.find(a => a.id === id);
    if (!alb) return;

    const modalExistente = document.getElementById('modalEditarFaltantes');
    if (modalExistente) modalExistente.remove();

    const pendCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
    const pendSubs = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
    const pendMats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);

    const recCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'entrada');
    const recSubs = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'entrada');
    const recMats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'entrada');

    const listaEditar = [];

    pendCables.forEach(c => {
        const faltan = parseFloat(c.metros) || 0;
        const recItem = recCables.find(r => r.id === `${c.id}-REC`) || recCables.find(r => r.tipoCable === c.tipoCable && r.id !== c.id);
        const rec = recItem ? (parseFloat(recItem.metros) || 0) : 0;
        listaEditar.push({ categoria: 'cable', idPend: c.id, idRec: recItem ? recItem.id : null, icono: '🔌', nombre: c.tipoCable, faltan, total: faltan + rec, unidad: 'm' });
    });

    pendSubs.forEach(s => {
        const faltan = parseFloat(s.metros) || 0;
        const recItem = recSubs.find(r => r.id === `${s.id}-REC`) || recSubs.find(r => r.tipoSubconducto === s.tipoSubconducto && r.id !== s.id);
        const rec = recItem ? (parseFloat(recItem.metros) || 0) : 0;
        listaEditar.push({ categoria: 'subconducto', idPend: s.id, idRec: recItem ? recItem.id : null, icono: '🛡️', nombre: s.tipoSubconducto, faltan, total: faltan + rec, unidad: 'm' });
    });

    pendMats.forEach(m => {
        const faltan = parseFloat(m.cantidad) || 0;
        const recItem = recMats.find(r => r.id === `${m.id}-REC`) || recMats.find(r => r.descripcion === m.descripcion && r.id !== m.id);
        const rec = recItem ? (parseFloat(recItem.cantidad) || 0) : 0;
        listaEditar.push({ categoria: 'general', idPend: m.id, idRec: recItem ? recItem.id : null, icono: '🛒', nombre: m.descripcion, faltan, total: faltan + rec, unidad: 'u' });
    });

    const notaActual = extraerNotaLibreFaltante(alb.materialFaltante);

    const filasHtml = listaEditar.length > 0
        ? listaEditar.map(item => `
            <div class="fila-edit-faltante" data-cat="${item.categoria}" data-idpend="${item.idPend}" data-idrec="${item.idRec || ''}" data-total="${item.total}" data-icono="${item.icono}" data-unidad="${item.unidad}" data-nombre="${String(item.nombre).replace(/"/g, '&quot;')}" style="background:#fff; border:1px solid #E5E5EA; border-radius:8px; padding:10px 12px; display:flex; justify-content:space-between; align-items:center; gap:12px; flex-wrap:wrap;">
                <div style="flex:1; min-width:200px;">
                    <div style="font-size:12.5px; font-weight:600; color:var(--text-primary); line-height:1.35;">${item.icono} ${item.nombre}</div>
                    <div style="font-size:11px; color:var(--text-secondary); margin-top:3px;">Total pedido en albarán: <b>${item.total} ${item.unidad}</b> (Pon 0 si ya llegó todo)</div>
                </div>
                <div style="display:flex; align-items:center; gap:6px; background:rgba(255,59,48,0.06); padding:6px 10px; border-radius:8px; border:1px solid rgba(255,59,48,0.25);">
                    <span style="font-size:11.5px; font-weight:700; color:var(--system-red);">Faltan:</span>
                    <input type="number" class="input-nuevo-faltante" min="0" max="${item.total}" step="1" value="${item.faltan}" oninput="this.value = this.value.replace(/[^0-9]/g, ''); if(parseInt(this.value) > ${item.total}) this.value = ${item.total};" style="width:62px; padding:4px 6px; border:1px solid #ccc; border-radius:6px; text-align:center; font-weight:800; font-size:13px;">
                    <span style="font-size:11.5px; color:var(--text-secondary);">/ ${item.total} ${item.unidad}</span>
                </div>
            </div>
        `).join('')
        : `<p style="font-size:13px; color:var(--text-secondary); text-align:center; padding:12px;">Este albarán solo contiene una nota manual de faltante.</p>`;

    const modalHtml = `
    <div id="modalEditarFaltantes" class="modal active">
        <div class="modal-content" style="max-width: 640px;">
            <div class="modal-header">
                <h3 style="font-size:16px;">✏️ Editar Material Faltante (${alb.id})</h3>
                <button type="button" class="modal-close" onclick="document.getElementById('modalEditarFaltantes').remove()">&times;</button>
            </div>
            <div class="modal-body" style="padding: 20px;">
                <p style="font-size:12.5px; color:var(--text-secondary); margin-top:0; margin-bottom:12px;">
                    Ajusta las unidades que faltan. La diferencia respecto al total pedido se cuadrará automáticamente en tu stock recibido.
                </p>
                <div style="display:flex; flex-direction:column; gap:8px; max-height:320px; overflow-y:auto; margin-bottom:14px;">
                    ${filasHtml}
                </div>
                <div class="form-group" style="margin-bottom:16px;">
                    <label style="font-size:12px; font-weight:600;">Nota adicional (opcional)</label>
                    <input type="text" id="inputNotaEditarFaltante" value="${notaActual.replace(/"/g, '&quot;')}" placeholder="Ej: Pendiente entrega próxima semana..." style="width:100%; padding:8px 10px; border:1px solid #ccc; border-radius:8px; font-size:13px;">
                </div>
                <div class="form-actions" style="display:flex; justify-content:flex-end; gap:10px;">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('modalEditarFaltantes').remove()">Cancelar</button>
                    <button type="button" class="btn btn-warning" onclick="guardarEdicionFaltantes('${alb.id}')">💾 Guardar Cambios</button>
                </div>
            </div>
        </div>
    </div>`;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
}
window.abrirModalEditarFaltantes = abrirModalEditarFaltantes;

function guardarEdicionFaltantes(id) {
    const alb = albaranes.find(a => a.id === id);
    if (!alb) return;

    const filasDom = document.querySelectorAll('#modalEditarFaltantes .fila-edit-faltante');
    const notaLibre = (document.getElementById('inputNotaEditarFaltante')?.value || '').trim();
    const hoy = new Date().toISOString().split('T')[0];
    const nuevasDescripciones = [];

    for (const fila of filasDom) {
        const cat = fila.dataset.cat;
        const idPend = fila.dataset.idpend;
        const idRec = fila.dataset.idrec;
        const total = parseFloat(fila.dataset.total) || 0;
        const icono = fila.dataset.icono || '🛒';
        const unidad = fila.dataset.unidad || 'u';
        const nombre = fila.dataset.nombre || '';
        const nuevoFaltan = parseFloat(fila.querySelector('.input-nuevo-faltante')?.value) || 0;

        if (nuevoFaltan < 0 || nuevoFaltan > total) {
            return mostrarToast(`❌ La cantidad faltante de "${nombre}" debe estar entre 0 y ${total}.`);
        }

        const nuevoRecibido = total - nuevoFaltan;
        let arr = cat === 'cable' ? cables : (cat === 'subconducto' ? subconductos : materialesGenerales);
        const campoCant = cat === 'general' ? 'cantidad' : 'metros';

        const itemPend = arr.find(x => x.id === idPend);
        let itemRec = idRec ? arr.find(x => x.id === idRec) : null;

        if (nuevoFaltan === 0) {
            // Ya no falta nada de este material: todo pasa a recibido ('entrada')
            if (itemRec && itemPend) {
                itemRec[campoCant] = total;
                itemRec.observaciones = `Recibido completo tras ajuste Alb: ${id}`;
                const idx = arr.findIndex(x => x.id === idPend);
                if (idx !== -1) arr.splice(idx, 1);
            } else if (itemPend) {
                itemPend[campoCant] = total;
                itemPend.accion = 'entrada';
                itemPend.fecha = hoy;
                itemPend.observaciones = `Recibido completo tras ajuste Alb: ${id}`;
            }
        } else {
            // Sigue faltando una parte (o el total)
            if (itemPend) {
                itemPend[campoCant] = nuevoFaltan;
                itemPend.observaciones = nuevoRecibido > 0
                    ? `Faltante parcial (${nuevoFaltan} de ${total}) Alb: ${id}`
                    : `Faltante completo (${total}) Alb: ${id}`;
            }

            if (nuevoRecibido > 0) {
                if (itemRec) {
                    itemRec[campoCant] = nuevoRecibido;
                    itemRec.observaciones = `Entrega parcial (${nuevoRecibido} de ${total}) Alb: ${id}`;
                } else if (itemPend) {
                    arr.push({
                        ...itemPend,
                        id: `${itemPend.id}-REC`,
                        [campoCant]: nuevoRecibido,
                        accion: 'entrada',
                        fecha: hoy,
                        observaciones: `Entrega parcial (${nuevoRecibido} de ${total}) Alb: ${id}`
                    });
                }
                nuevasDescripciones.push(`${icono} Faltan ${nuevoFaltan}${unidad === 'u' ? '' : unidad} de ${total}${unidad === 'u' ? '' : unidad} (recibidos ${nuevoRecibido}${unidad === 'u' ? '' : unidad}) - ${nombre}`);
            } else {
                // Si se corrigió a que faltan TODOS (0 recibidos), eliminamos la entrada parcial previa
                if (itemRec) {
                    const idxRec = arr.findIndex(x => x.id === itemRec.id);
                    if (idxRec !== -1) arr.splice(idxRec, 1);
                }
                nuevasDescripciones.push(`${icono} ${total}${unidad === 'u' ? '' : unidad} - ${nombre}`);
            }
        }
    }

    let textoFinal = nuevasDescripciones.join(' | ');
    if (notaLibre && (nuevasDescripciones.length > 0 || filasDom.length === 0)) {
        textoFinal += (textoFinal ? ' | Nota: ' : 'Nota: ') + notaLibre;
    }

    // Si pusiste 0 en todos los materiales faltantes, el albarán queda limpio y pasa a Recibidos
    alb.materialFaltante = textoFinal.trim() !== '' ? textoFinal.trim() : null;

    const modalEl = document.getElementById('modalEditarFaltantes');
    if (modalEl) modalEl.remove();

    guardarTodosLosDatos();
    actualizarUI();
    mostrarToast(alb.materialFaltante ? '✅ Cantidades faltantes y stock actualizados' : '✅ Todo recibido: el albarán pasó a Recibidos');
}
window.guardarEdicionFaltantes = guardarEdicionFaltantes;

// Renderiza un bloque limpio y ordenado para las tarjetas de Re-solicitud (-RE / Backorder)
function renderizarBloqueResolicitudOrdenado(alb) {
    const id = alb.id;
    const obsRaw = String(alb.observaciones || '');

    // Detectar el ID del albarán original (ej: ALB-468868)
    const matchOrigen = obsRaw.match(/Faltante de:\s*([^)]+)\)/i);
    const idOrigen = matchOrigen ? matchOrigen[1].trim() : id.replace(/-RE$/i, '');

    // Leer los materiales reales vinculados a esta re-solicitud (siempre exactos incluso si luego los editas)
    const pendCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
    const pendSubs = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
    const pendMats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);

    const filas = [];
    pendCables.forEach(c => filas.push({ icono: '🔌', cant: `${c.metros} m`, nombre: c.tipoCable }));
    pendSubs.forEach(s => filas.push({ icono: '🛡️', cant: `${s.metros} m`, nombre: s.tipoSubconducto }));
    pendMats.forEach(m => filas.push({ icono: '🛒', cant: `${m.cantidad} u`, nombre: m.descripcion }));

    // Extraer solo notas reales escritas a mano (ignorando el volcado automático antiguo de "BACKORDER... Nota original: ...")
    let notaLimpia = '';
    if (obsRaw && !obsRaw.includes('BACKORDER (Faltante de:')) {
        notaLimpia = obsRaw;
    } else if (obsRaw.includes('Nota:')) {
        const partesNota = obsRaw.split(' | ').filter(p => p.trim().toLowerCase().startsWith('nota:'));
        notaLimpia = partesNota.map(p => p.replace(/^nota:\s*/i, '').trim()).join(' - ');
    }

    const itemsHtml = filas.map(f => `
        <div style="background:#fff; border:1px solid rgba(255,149,0,0.22); border-left:3px solid var(--system-orange); border-radius:8px; padding:7px 10px; display:flex; flex-direction:column; gap:3px;">
            <div>
                <span style="display:inline-block; background:rgba(255,149,0,0.12); color:#D97706; font-weight:700; font-size:11px; padding:2px 8px; border-radius:6px;">
                    ${f.icono} Re-solicitado: ${f.cant}
                </span>
            </div>
            <div style="font-size:12px; color:var(--text-primary); font-weight:500; line-height:1.35; word-break:break-word;">
                ${f.nombre}
            </div>
        </div>
    `).join('');

    return `
    <div style="margin-top:12px; background:rgba(255,149,0,0.05); border:1px solid rgba(255,149,0,0.25); border-radius:10px; padding:10px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:${filas.length > 0 ? '8px' : '0'}; flex-wrap:wrap; gap:4px;">
            <span style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.3px; color:#D97706;">
                🔄 Material Re-solicitado (${filas.length})
            </span>
            <span style="font-size:11px; color:var(--text-secondary); font-weight:600;">
                Origen: ${idOrigen}
            </span>
        </div>
        ${filas.length > 0 ? `<div style="display:flex; flex-direction:column; gap:6px;">${itemsHtml}</div>` : ''}
        ${notaLimpia ? `<div style="margin-top:8px; padding-top:6px; border-top:1px dashed rgba(255,149,0,0.3); font-size:11.5px; color:var(--text-secondary);"><b>📝 Nota:</b> ${notaLimpia}</div>` : ''}
    </div>`;
}

function mostrarAlbaranes() {
    const tabActiva = document.querySelector('.tab-btn.active')?.dataset?.tab;
    const contenedor = document.getElementById(`lista-${tabActiva}`);
    if (!contenedor) return;
    
    let fAlb = filtrarPorEmpresa(albaranes);
    let abs = [];
    if(tabActiva === 'pendientes') abs = fAlb.filter(a => a.estado === 'pendiente');
    if(tabActiva === 'recibidos') abs = fAlb.filter(a => a.estado === 'recibido' && (!a.materialFaltante || String(a.materialFaltante).trim() === ""));
    if(tabActiva === 'faltantes') abs = fAlb.filter(a => a.estado === 'recibido' && a.materialFaltante && String(a.materialFaltante).trim() !== "");

    if (abs.length === 0) {
        contenedor.innerHTML = `<div style="text-align:center; padding:40px; color:var(--text-secondary);">No hay albaranes aquí</div>`;
        return;
    }

    abs.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    if (vistaAlbaranes === 'tabla') {
        const filasTabla = abs.map(a => {
            const esFaltante = a.materialFaltante && String(a.materialFaltante).trim() !== "";
            const esResolicitud = Boolean(a.isBackorder || String(a.id || '').endsWith('-RE'));
            const estadoClass = a.estado === 'pendiente' ? 'status-pendiente' : (esFaltante ? 'status-faltante' : 'status-recibido');
            const estadoText = a.estado === 'pendiente' ? 'Pendiente' : (esFaltante ? 'Faltante' : 'Recibido');

            let btns = `<button class="btn btn-info" onclick="verArchivoAlbaran('${a.id}')" title="Ver Material">📄</button>`;
            btns += `<button class="btn btn-secondary" onclick="duplicarAlbaran('${a.id}')" title="Duplicar Albarán">📋</button>`;
            if (a.estado === 'pendiente') {
                btns += `<button class="btn btn-warning" onclick="abrirModalEditarAlbaran('${a.id}')" title="Editar">✏️</button>`;
                btns += `<button class="btn btn-success" onclick="abrirModalRecepcion('${a.id}')" title="Marcar Recibido">✅</button>`;
            } else if (esFaltante) {
                btns += `<button class="btn btn-warning" onclick="abrirModalEditarFaltantes('${a.id}')" title="Editar Faltantes">✏️</button>`;
                btns += `<button class="btn btn-info" onclick="resolicitarFaltante('${a.id}')" title="Re-solicitar Faltante">🔄</button>`;
            }
            btns += `<button class="btn btn-secondary" onclick="eliminarAlbaran('${a.id}')" title="Eliminar">🗑️</button>`;

            const safeObraTbl = String(a.idObra || '').replace(/'/g, "\\'");
            return `
            <tr id="card-${a.id}">
                <td>
                    <span class="albaran-id">${a.id}</span>
                    ${esResolicitud ? `<span style="font-size:10px; background:var(--system-orange-bg); color:var(--system-orange); padding:2px 5px; border-radius:4px; font-weight:700; margin-left:4px;">RE</span>` : ''}
                </td>
                <td><span class="badge-empresa" style="margin-left:0;">${a.empresa}</span></td>
                <td style="font-weight:600;"><span class="obra-link" onclick="abrirExpedienteObra('${safeObraTbl}')" title="Ver Expediente completo de esta obra">${a.idObra || ''}</span></td>
                <td style="color:var(--text-secondary); font-size:12.5px;">${a.crLateral || '-'}</td>
                <td style="white-space:nowrap;">${new Date(a.fecha).toLocaleDateString()}</td>
                <td><span class="status-badge ${estadoClass}">${estadoText}</span></td>
                <td><div class="compact-table-actions">${btns}</div></td>
            </tr>`;
        }).join('');

        contenedor.innerHTML = `
        <div class="compact-table-wrap">
            <table class="compact-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Empresa</th>
                        <th>Obra</th>
                        <th>CR y Lateral</th>
                        <th>Fecha</th>
                        <th>Estado</th>
                        <th style="text-align:right;">Acciones</th>
                    </tr>
                </thead>
                <tbody>${filasTabla}</tbody>
            </table>
        </div>`;
        return;
    }

    contenedor.innerHTML = abs.map(a => {
        const esFaltante = a.materialFaltante && String(a.materialFaltante).trim() !== "";
        const esResolicitud = Boolean(a.isBackorder || String(a.id || '').endsWith('-RE') || String(a.observaciones || '').includes('BACKORDER (Faltante de:'));
        const estadoClass = a.estado === 'pendiente' ? 'status-pendiente' : (esFaltante ? 'status-faltante' : 'status-recibido');
        const estadoText = a.estado === 'pendiente' ? 'Pendiente' : (esFaltante ? 'Faltante' : 'Recibido');
        
        let actions = `<div class="albaran-actions">`;
        if ((a.archivo && (a.archivo.tablaHtml || a.archivo.base64)) || esResolicitud || esFaltante) {
            actions += `<button class="btn btn-info" onclick="verArchivoAlbaran('${a.id}')">📄 Ver Material</button>`;
        }
        actions += `<button class="btn btn-secondary" onclick="duplicarAlbaran('${a.id}')">📋 Duplicar</button>`;
        
        if (a.estado === 'pendiente') {
            actions += `<button class="btn btn-warning" onclick="abrirModalEditarAlbaran('${a.id}')">✏️ Editar</button>`;
            actions += `<button class="btn btn-success" onclick="abrirModalRecepcion('${a.id}')">✅ Marcar Recibido</button>`;
        } else if (esFaltante) {
            actions += `<button class="btn btn-warning" onclick="abrirModalEditarFaltantes('${a.id}')">✏️ Editar Faltantes</button>`;
            actions += `<button class="btn btn-info w-100" onclick="resolicitarFaltante('${a.id}')">🔄 Re-solicitar Faltante</button>`;
        }
        actions += `<button class="btn btn-secondary" onclick="eliminarAlbaran('${a.id}')">🗑️ Eliminar</button></div>`;

        const cablesAsociados = cables.filter(c => c.idAlbaranAsociado === a.id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0).length;
        const subAsociados = subconductos.filter(s => s.idAlbaranAsociado === a.id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0).length;
        const matAsociados = materialesGenerales.filter(m => m.idAlbaranAsociado === a.id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0).length;
        
        const badgeStyle = `display:inline-block; white-space:nowrap; font-size:11px; padding:2px 7px; border-radius:6px;`;
        let etiquetas = `<span class="badge-empresa" style="white-space:nowrap;">${a.empresa}</span>`;
        if (esResolicitud) etiquetas += `<b style="${badgeStyle} background:rgba(255,149,0,0.12); color:var(--system-orange);">🔄 RE-SOLICITUD</b>`;
        if (cablesAsociados > 0) etiquetas += `<b style="${badgeStyle} background:rgba(0,122,255,0.1); color:var(--system-blue);">⏳ ${cablesAsociados} cables</b>`;
        if (subAsociados > 0) etiquetas += `<b style="${badgeStyle} background:rgba(255,149,0,0.1); color:var(--system-orange);">🛡️ ${subAsociados} subcond.</b>`;
        if (matAsociados > 0) etiquetas += `<b style="${badgeStyle} background:rgba(0,122,255,0.1); color:var(--system-blue);">🛒 ${matAsociados} acc.</b>`;

        let bloqueDetalleHtml = '';
        if (esFaltante) {
            bloqueDetalleHtml = renderizarBloqueFaltantesOrdenado(a);
        } else if (esResolicitud && a.estado === 'pendiente') {
            bloqueDetalleHtml = renderizarBloqueResolicitudOrdenado(a);
        } else if (a.observaciones && !String(a.observaciones).includes('BACKORDER (Faltante de:')) {
            bloqueDetalleHtml = `<div class="info-row" style="margin-top:8px; font-size:12px; color:var(--text-secondary); background: var(--bg-system); padding: 6px 8px; border-radius: 6px;"><em>📝 Obs: ${a.observaciones}</em></div>`;
        }

        return `
        <div class="albaran-card" id="card-${a.id}">
            <div class="albaran-header" style="align-items:flex-start; gap:8px;">
                <div style="display:flex; flex-wrap:wrap; align-items:center; gap:6px;">
                    <span class="albaran-id">${a.id}</span> ${etiquetas}
                </div>
                <span class="status-badge ${estadoClass}" style="flex-shrink:0;">${estadoText}</span>
            </div>
            <div class="albaran-info">
                <div class="info-row"><span class="info-label">Obra:</span><span class="info-value"><span class="obra-link" onclick="abrirExpedienteObra('${String(a.idObra || '').replace(/'/g, "\\'")}')" title="Ver Expediente completo de esta obra">${a.idObra}</span></span></div>
                <div class="info-row"><span class="info-label">Fecha:</span><span class="info-value">${new Date(a.fecha).toLocaleDateString()}</span></div>
                ${bloqueDetalleHtml}
            </div>
            ${actions}
        </div>`;
    }).join('');
}

function toggleInputCantidadFaltante(checkbox, idItem) {
    const wrap = document.getElementById(`wrap-faltante-${idItem}`);
    if (wrap) wrap.style.display = checkbox.checked ? 'flex' : 'none';
}
window.toggleInputCantidadFaltante = toggleInputCantidadFaltante;

function renderItemRecepcionFaltante(idItem, icono, total, unidad, nombre) {
    const sufijo = unidad ? unidad : '';
    return `
    <div class="item-recepcion-row" style="background:var(--bg-card); padding:8px 10px; border-radius:8px; border:1px solid #E5E5EA; display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <label class="checkbox-label" style="margin:0; flex:1; min-width:180px;">
            <input type="checkbox" class="check-faltante" value="${idItem}" data-total="${total}" data-nombre="${String(nombre).replace(/"/g, '&quot;')}" data-icono="${icono}" data-unidad="${sufijo}" onchange="toggleInputCantidadFaltante(this, '${idItem}')">
            <span class="checkbox-custom"></span> 
            <span class="texto-item-recepcion" style="font-size:13px;">${icono} ${total}${sufijo} - ${nombre}</span>
        </label>
        <div id="wrap-faltante-${idItem}" style="display:none; align-items:center; gap:6px; background:rgba(255,59,48,0.06); padding:4px 8px; border-radius:6px; border:1px solid rgba(255,59,48,0.25);">
            <span style="font-size:11px; color:var(--system-red); font-weight:600; white-space:nowrap;">Faltan (opc.):</span>
            <input type="number" id="qty-faltante-${idItem}" min="1" max="${total}" step="1" placeholder="${total}" oninput="this.value = this.value.replace(/[^0-9]/g, ''); if(parseInt(this.value) > ${total}) this.value = ${total};" style="width:58px; padding:3px 6px; border:1px solid #ccc; border-radius:4px; text-align:center; font-size:12px; font-weight:bold;">
            <span style="font-size:11px; color:var(--text-secondary); white-space:nowrap;">/ ${total}${sufijo}</span>
        </div>
    </div>`;
}

function abrirModalRecepcion(id) {
    albaranSeleccionado = albaranes.find(a => a.id === id);
    document.getElementById('modalRecepcion').classList.add('active');
    document.querySelector('input[name="estadoRecepcion"][value="completo"]').checked = true;
    document.getElementById('materialFaltante').value = '';
    
    const listaItems = document.getElementById('listaItemsFaltantes');
    listaItems.innerHTML = '';
    
    const esperadosCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
    const esperadosSub = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
    const esperadosMat = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);

    let html = '';
    if (esperadosCables.length === 0 && esperadosSub.length === 0 && esperadosMat.length === 0) {
        html = '<p style="font-size:13px; color:var(--text-secondary);">No hay materiales en camino asociados a este albarán.</p>';
    } else {
        esperadosCables.forEach(c => { html += renderItemRecepcionFaltante(c.id, '🔌', c.metros, 'm', c.tipoCable); });
        esperadosSub.forEach(s => { html += renderItemRecepcionFaltante(s.id, '🛡️', s.metros, 'm', s.tipoSubconducto); });
        esperadosMat.forEach(m => { html += renderItemRecepcionFaltante(m.id, '🛒', m.cantidad, '', m.descripcion); });
    }
    listaItems.innerHTML = html;
    toggleDetalleFaltante();
}

function toggleDetalleFaltante() {
    const val = document.querySelector('input[name="estadoRecepcion"]:checked').value;
    document.getElementById('detalleFaltante').style.display = val === 'incompleto' ? 'block' : 'none';
    document.querySelectorAll('.radio-option').forEach(el => el.classList.remove('selected'));
    document.querySelector(`input[name="estadoRecepcion"]:checked`).closest('.radio-option').classList.add('selected');
}

function confirmarRecepcion() {
    if(!albaranSeleccionado) return;
    const estado = document.querySelector('input[name="estadoRecepcion"]:checked').value;
    const notaAdicional = document.getElementById('materialFaltante').value;
    
    const checkboxesTotales = document.querySelectorAll('.check-faltante');
    const checkboxesFaltantes = document.querySelectorAll('.check-faltante:checked');

    if(estado === 'incompleto') {
        if(checkboxesTotales.length > 0 && checkboxesFaltantes.length === 0) {
            return mostrarToast('❌ Por favor, marca en las casillas exactamente qué material no ha llegado.');
        }
        if(checkboxesTotales.length === 0 && !notaAdicional.trim()) {
            return mostrarToast('❌ Debes añadir una nota indicando qué material falta.');
        }
    }

    // Mapa con los ítems marcados como faltantes y cuántas unidades faltan exactamente
    const mapaFaltantes = new Map();
    let descripciones = [];

    if (estado === 'incompleto') {
        for (const cb of checkboxesFaltantes) {
            const idItem = cb.value;
            const totalPedido = parseFloat(cb.dataset.total) || 0;
            const icono = cb.dataset.icono || '🛒';
            const unidad = cb.dataset.unidad || '';
            const nombre = cb.dataset.nombre || '';
            const inputQty = document.getElementById(`qty-faltante-${idItem}`);
            const valorEscrito = inputQty && inputQty.value.trim() !== '' ? parseFloat(inputQty.value) : totalPedido;

            if (isNaN(valorEscrito) || valorEscrito <= 0 || valorEscrito > totalPedido) {
                return mostrarToast(`❌ La cantidad faltante de "${nombre}" debe estar entre 1 y ${totalPedido}.`);
            }

            const cantFaltante = valorEscrito;
            const cantRecibida = totalPedido - cantFaltante;
            mapaFaltantes.set(idItem, { totalPedido, cantFaltante, cantRecibida });

            if (cantRecibida > 0) {
                descripciones.push(`${icono} Faltan ${cantFaltante}${unidad} de ${totalPedido}${unidad} (recibidos ${cantRecibida}${unidad}) - ${nombre}`);
            } else {
                descripciones.push(`${icono} ${totalPedido}${unidad} - ${nombre}`);
            }
        }
    }

    let textoFaltante = '';
    if (estado === 'incompleto') {
        if (descripciones.length > 0) textoFaltante = descripciones.join(' | ');
        if (notaAdicional.trim() !== '') {
            textoFaltante += (textoFaltante ? " | Nota: " : "Nota: ") + notaAdicional;
        }
    }

    albaranSeleccionado.estado = 'recibido';
    albaranSeleccionado.materialFaltante = estado === 'incompleto' ? textoFaltante.trim() : null;
    
    const hoy = new Date().toISOString().split('T')[0];
    let itemsIngresados = 0;

    // Procesar CABLES
    const nuevosCablesParciales = [];
    cables.forEach(c => {
        if (c.idAlbaranAsociado === albaranSeleccionado.id && c.accion === 'pendiente_recepcion') {
            if (!mapaFaltantes.has(c.id)) {
                c.accion = 'entrada'; c.fecha = hoy; c.observaciones = `Recibido con Albarán: ${albaranSeleccionado.id}`; itemsIngresados++;
            } else {
                const info = mapaFaltantes.get(c.id);
                if (info.cantRecibida > 0) {
                    // Parte entregada entra al stock disponible
                    nuevosCablesParciales.push({
                        ...c,
                        id: `${c.id}-REC`,
                        metros: info.cantRecibida,
                        accion: 'entrada',
                        fecha: hoy,
                        observaciones: `Entrega parcial (${info.cantRecibida}m de ${info.totalPedido}m) Alb: ${albaranSeleccionado.id}`
                    });
                    // Parte que falta se queda en pendiente_recepcion con la cantidad restante
                    c.metros = info.cantFaltante;
                    c.observaciones = `Faltante parcial (${info.cantFaltante}m de ${info.totalPedido}m) Alb: ${albaranSeleccionado.id}`;
                    itemsIngresados++;
                }
            }
        }
    });
    if (nuevosCablesParciales.length > 0) cables.push(...nuevosCablesParciales);

    // Procesar SUBCONDUCTOS
    const nuevosSubParciales = [];
    subconductos.forEach(s => {
        if (s.idAlbaranAsociado === albaranSeleccionado.id && s.accion === 'pendiente_recepcion') {
            if (!mapaFaltantes.has(s.id)) {
                s.accion = 'entrada'; s.fecha = hoy; s.observaciones = `Recibido con Albarán: ${albaranSeleccionado.id}`; itemsIngresados++;
            } else {
                const info = mapaFaltantes.get(s.id);
                if (info.cantRecibida > 0) {
                    nuevosSubParciales.push({
                        ...s,
                        id: `${s.id}-REC`,
                        metros: info.cantRecibida,
                        accion: 'entrada',
                        fecha: hoy,
                        observaciones: `Entrega parcial (${info.cantRecibida}m de ${info.totalPedido}m) Alb: ${albaranSeleccionado.id}`
                    });
                    s.metros = info.cantFaltante;
                    s.observaciones = `Faltante parcial (${info.cantFaltante}m de ${info.totalPedido}m) Alb: ${albaranSeleccionado.id}`;
                    itemsIngresados++;
                }
            }
        }
    });
    if (nuevosSubParciales.length > 0) subconductos.push(...nuevosSubParciales);

    // Procesar MATERIALES GENERALES (ej. Cajas FOSC)
    const nuevosMatParciales = [];
    materialesGenerales.forEach(m => {
        if (m.idAlbaranAsociado === albaranSeleccionado.id && m.accion === 'pendiente_recepcion') {
            if (!mapaFaltantes.has(m.id)) {
                m.accion = 'entrada'; m.fecha = hoy; m.observaciones = `Recibido con Albarán: ${albaranSeleccionado.id}`; itemsIngresados++;
            } else {
                const info = mapaFaltantes.get(m.id);
                if (info.cantRecibida > 0) {
                    nuevosMatParciales.push({
                        ...m,
                        id: `${m.id}-REC`,
                        cantidad: info.cantRecibida,
                        accion: 'entrada',
                        fecha: hoy,
                        observaciones: `Entrega parcial (${info.cantRecibida} de ${info.totalPedido}) Alb: ${albaranSeleccionado.id}`
                    });
                    m.cantidad = info.cantFaltante;
                    m.observaciones = `Faltante parcial (${info.cantFaltante} de ${info.totalPedido}) Alb: ${albaranSeleccionado.id}`;
                    itemsIngresados++;
                }
            }
        }
    });
    if (nuevosMatParciales.length > 0) materialesGenerales.push(...nuevosMatParciales);

    guardarTodosLosDatos(); cerrarTodosLosModales(); 
    mostrarToast('✅ Recepción completada');
    if (itemsIngresados > 0) setTimeout(() => mostrarToast(`📦 ${itemsIngresados} artículo(s) ingresados al stock disponible`), 1000);
}

async function resolicitarFaltante(id) {
    if(!confirm('¿Crear un nuevo Albarán en PENDIENTES y descargar el Excel V16 con el material faltante?')) return;
    
    const albOriginal = albaranes.find(a => a.id === id);
    if(!albOriginal) return;

    const nuevoId = albOriginal.id + '-RE';
    const obraBaseOriginal = String(albOriginal.idObra || '').replace(/_REPETIDO$/i, '').trim();
    const nuevaObraRepetida = `${obraBaseOriginal}_REPETIDO`;
    let materialMovido = 0;

    cables.forEach(c => {
        if (c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0) { 
            c.idAlbaranAsociado = nuevoId; c.idObra = nuevaObraRepetida; materialMovido++; c.observaciones = 'Re-solicitado (Backorder)';
        }
    });
    subconductos.forEach(s => {
        if (s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0) { 
            s.idAlbaranAsociado = nuevoId; s.idObra = nuevaObraRepetida; materialMovido++; s.observaciones = 'Re-solicitado (Backorder)';
        }
    });
    materialesGenerales.forEach(m => {
        if (m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0) { 
            m.idAlbaranAsociado = nuevoId; m.idObra = nuevaObraRepetida; materialMovido++; m.observaciones = 'Re-solicitado (Backorder)';
        }
    });

    const textoFaltanteOriginal = albOriginal.materialFaltante || 'Material pendiente de recepción';
    albOriginal.materialFaltante = null;

    albaranes.push({
        id: nuevoId, 
        empresa: albOriginal.empresa,
        idEmpresa: albOriginal.idEmpresa || '',
        contrata: albOriginal.contrata || 'REDES CARRERAS S.L.',
        crLateral: albOriginal.crLateral || '',
        poblacion: albOriginal.poblacion || '',
        nAlbaran: albOriginal.nAlbaran || '',
        idObra: nuevaObraRepetida, 
        fecha: new Date().toISOString().split('T')[0], 
        cuentaCargo: albOriginal.cuentaCargo, 
        tipoInstalacion: albOriginal.tipoInstalacion,
        jefeObra: albOriginal.jefeObra,
        observaciones: extraerNotaLibreFaltante(textoFaltanteOriginal) || `Re-solicitud de faltantes (${albOriginal.id})`,
        idAlbaranOrigen: albOriginal.id,
        estado: 'pendiente', 
        materialFaltante: null, 
        isBackorder: true, 
        archivo: null 
    });

    guardarTodosLosDatos(); 
    actualizarUI();
    mostrarToast(`✅ Re-solicitud creada (${nuevaObraRepetida}) con ${materialMovido} artículo(s).`);

    if (materialMovido > 0) {
        await reGenerarExcelAlbaran(nuevoId);
    }
}

function eliminarAlbaran(id) {
    if(confirm('¿Eliminar albarán permanentemente?')) { 
        albaranes = albaranes.filter(a=>a.id!==id); 
        cables = cables.filter(c => !(c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion'));
        subconductos = subconductos.filter(s => !(s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion'));
        materialesGenerales = materialesGenerales.filter(m => !(m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion'));
        guardarTodosLosDatos(); 
    }
}

// ===== MATERIALES GENERALES =====
function abrirModalEntradaMaterial() { document.getElementById('modalEntradaMaterial').classList.add('active'); establecerFechaActual(); }
function abrirModalSalidaMaterial() { document.getElementById('modalSalidaMaterial').classList.add('active'); establecerFechaActual(); }

function agregarMaterialGeneral(form, accion) {
    const cantidad = parseFloat(form.get('cantidad'));
    if (isNaN(cantidad) || cantidad <= 0) return mostrarToast('❌ La cantidad debe ser mayor a 0');
    
    let descripcion = form.get('descripcion');
    if(!descripcion || descripcion.trim() === '') return mostrarToast('❌ La descripción es obligatoria');

    materialesGenerales.push({
        id: `MAT-${Date.now().toString().slice(-6)}`,
        empresa: form.get('empresa'), 
        tipoMaterial: 'general', idObra: form.get('idObra') || 'Almacén',
        descripcion: descripcion.toUpperCase().trim(), cantidad: cantidad, accion: accion,
        fecha: form.get('fecha'), observaciones: form.get('observaciones') || ''
    });

    guardarTodosLosDatos(); cerrarTodosLosModales();
    mostrarToast(`✅ Material ${accion === 'entrada' ? 'guardado' : 'restado'} del stock`);
}

function actualizarOpcionesMaterialesGral(empresaFiltro = null) {
    const emp = empresaFiltro || empresaActiva;
    let matFiltrados = materialesGenerales;
    if (emp !== 'Todas') matFiltrados = materialesGenerales.filter(m => m.empresa === emp);

    const descripciones = [...new Set(matFiltrados.map(m => m.descripcion))].sort();
    const html = descripciones.map(d => `<option value="${d}">${d}</option>`).join('');
    
    const datalist = document.getElementById('opcionesMaterialGral');
    if (datalist) datalist.innerHTML = html;
    
    const select = document.getElementById('selectMaterialSalida');
    if (select) select.innerHTML = '<option value="">Selecciona qué has gastado...</option>' + html;
}

function mostrarMaterialesGenerales() {
    const cont = document.getElementById('lista-materiales');
    if(!cont) return;
    
    const fMat = filtrarPorEmpresa(materialesGenerales);
    if(fMat.length === 0) { cont.innerHTML = '<p style="text-align:center; padding:40px; color:var(--text-secondary);">No hay materiales registrados.</p>'; return; }

    const agrupado = {};
    fMat.forEach(m => {
        const t = m.descripcion || 'Sin nombre';
        if(!agrupado[t]) agrupado[t] = { items: [], entrada:0, salida:0, pendiente:0 };
        agrupado[t].items.push(m);
        
        if(m.accion === 'entrada') agrupado[t].entrada += m.cantidad;
        else if(m.accion === 'instalacion') agrupado[t].salida += m.cantidad;
        else if(m.accion === 'pendiente_recepcion') agrupado[t].pendiente += m.cantidad;
    });

    let html = '';
    Object.keys(agrupado).sort().forEach(t => {
        const g = agrupado[t];
        const disp = g.entrada - g.salida;
        let cAlerta = 'stock-positivo';
        if(disp < 0) cAlerta = 'stock-negativo'; else if(disp < 10) cAlerta = 'stock-alerta';

        g.items.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        const renderCards = g.items.map(m => {
            const isEntrada = m.accion === 'entrada';
            const isPendiente = m.accion === 'pendiente_recepcion';
            
            const cardClass = isEntrada ? 'card-entrada' : (isPendiente ? 'card-pendiente-recepcion' : 'card-instalacion');
            const icon = isEntrada ? '📥' : (isPendiente ? '⏳' : '🔧');
            const label = isEntrada ? 'ENTRADA' : (isPendiente ? 'ESPERANDO ALBARÁN' : 'GASTADO');
            const badgeColor = isEntrada ? 'var(--system-green)' : (isPendiente ? 'var(--system-blue)' : 'var(--system-red)');
            const badgeBg = isEntrada ? 'rgba(52,199,89,0.1)' : (isPendiente ? 'rgba(0,122,255,0.1)' : 'rgba(255, 59, 48, 0.1)');

            return `
            <div class="albaran-card ${cardClass}" style="box-shadow:var(--shadow-sm); border:1px solid var(--bg-system); margin-bottom: 8px; padding: 16px;">
                <div class="info-row" style="margin-bottom: 8px; align-items:center;">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <b style="font-size:12px; color:${badgeColor}; background:${badgeBg}; padding: 4px 8px; border-radius: 6px;">${icon} ${label}</b>
                        <span class="badge-empresa">${m.empresa}</span>
                    </div>
                    <span style="font-size:16px; font-weight:800; color:var(--text-primary);">${m.cantidad}</span>
                </div>
                <div class="info-row" style="color:var(--text-secondary); font-size:12px; border-top: 1px solid var(--bg-system); padding-top: 10px;">
                    <span>🏢 Obra/Destino: ${m.idObra}</span>
                    <span>📅 ${new Date(m.fecha).toLocaleDateString()}</span>
                </div>
                ${m.observaciones ? `<div class="info-row" style="margin-top:8px; font-size:12px; color:var(--text-secondary); background: var(--bg-system); padding: 6px; border-radius: 6px;"><em>📝 Obs: ${m.observaciones}</em></div>` : ''}
                <button class="btn btn-secondary w-100" style="margin-top:12px; padding:8px; font-size: 13px; background: var(--bg-system);" onclick="eliminarMaterial('general','${m.id}')">🗑️ Eliminar</button>
            </div>`;
        });

        html += `
        <div class="tipo-section">
            <div class="tipo-header" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display==='none'?'block':'none'">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap: 12px;">
                    <h3 style="font-size:15px; font-weight:700; line-height:1.3; color:var(--text-primary); margin:0; word-break: break-word;">${t}</h3>
                </div>
                <div class="tipo-stock">
                    <span>📥 Entradas: ${g.entrada}</span> <span>🔧 Gastado: ${g.salida}</span>
                    ${g.pendiente > 0 ? `<span>⏳ Pendiente: ${g.pendiente}</span>` : ''}
                    <span class="${cAlerta}">✅ Disponible: ${disp}</span>
                </div>
            </div>
            <div style="display:none; background: #FAFAFA;">
                <div class="albaranes-grid" style="padding:16px;">${renderCards.join('')}</div>
            </div>
        </div>`;
    });
    cont.innerHTML = html;
}

// ===== MATERIALES Y STOCK (CABLES Y SUB) =====
function agregarMaterial(tipo, formData, accion) {
    const metrosInput = parseFloat(formData.get('metros'));
    if (isNaN(metrosInput) || metrosInput <= 0) return mostrarToast('❌ Los metros deben ser mayor a 0');

    let obra = formData.get('idObra');
    if (!obra || obra.trim() === '') obra = accion === 'merma' ? 'Baja / Almacén' : 'No especificada';

    const material = {
        id: `${tipo==='cable'?'CAB':'SUB'}-${Date.now().toString().slice(-6)}`,
        empresa: formData.get('empresa'),
        tipoMaterial: tipo, idObra: obra, tipoCable: formData.get('tipoCable') || formData.get('tipoSubconducto'),
        metros: metrosInput, accion: accion, fecha: formData.get('fecha'),
        observaciones: formData.get('observaciones') || '', solicitado: false 
    };

    if (tipo === 'cable') cables.push(material); else subconductos.push(material);
    guardarTodosLosDatos(); 
    mostrarToast(`✅ ${accion==='merma'?'Merma registrada':(tipo==='cable'?'Cable guardado':'Subconducto guardado')}`);
}

function calcularTotalSubconducto() {
    const x1 = parseFloat(document.getElementById('sub_x1').value) || 0;
    const x2 = parseFloat(document.getElementById('sub_x2').value) || 0;
    const x3 = parseFloat(document.getElementById('sub_x3').value) || 0;
    const x4 = parseFloat(document.getElementById('sub_x4').value) || 0;
    
    const total = (x1 * 1) + (x2 * 2) + (x3 * 3) + (x4 * 4);
    const metrosInput = document.getElementById('sub_metros_totales');
    
    if (total > 0 || document.getElementById('sub_x1').value || document.getElementById('sub_x2').value || document.getElementById('sub_x3').value || document.getElementById('sub_x4').value) {
        metrosInput.value = total.toFixed(1);
    }
}

function marcarSubconductoSolicitado(id) {
    const material = subconductos.find(s => s.id === id);
    if (material) {
        material.solicitado = true;
        if (material.accion === 'solicitado') material.accion = 'instalacion';
        guardarTodosLosDatos();
        mostrarToast('✅ Subconducto marcado como solicitado');
    }
}

function calcularStock(tipo) {
    const arr = filtrarPorEmpresa(tipo === 'cable' ? cables : subconductos).filter(m => (parseFloat(m.metros) || 0) > 0);
    let rec = 0, inst = 0, pend = 0, pendRec = 0, merma = 0;
    
    arr.forEach(m => { 
        if(m.accion === 'entrada') rec += m.metros; 
        else if (m.accion === 'pendiente_recepcion') pendRec += m.metros;
        else if (m.accion === 'merma') merma += m.metros;
        else {
            inst += m.metros; 
            const isSolicitado = m.solicitado === true || m.accion === 'solicitado';
            if(!isSolicitado && tipo === 'subconducto') pend += m.metros;
        }
    });
    return { recibido: rec, instalado: inst, merma: merma, disponible: rec - inst - merma, pendiente: pend, pendiente_recepcion: pendRec };
}

function calcularStockPorTipo(tipoMaterial) {
    const rawArray = filtrarPorEmpresa(tipoMaterial === 'cable' ? cables : subconductos)
        .filter(m => (parseFloat(m.metros) || 0) > 0);
    const stockPorTipo = {};

    rawArray.forEach(material => {
        const rawNombre = String(material.tipoCable || material.tipoSubconducto || 'General').trim();
        const nombreCanonico = tipoMaterial === 'cable'
            ? (normalizarNombreCableOficial(rawNombre) || rawNombre)
            : rawNombre;

        if (!stockPorTipo[nombreCanonico]) {
            stockPorTipo[nombreCanonico] = { recibido: 0, instalado: 0, pendiente: 0, pendiente_recepcion: 0, merma: 0, disponible: 0 };
        }

        const mts = parseFloat(material.metros) || 0;
        if (material.accion === 'entrada') stockPorTipo[nombreCanonico].recibido += mts;
        else if (material.accion === 'pendiente_recepcion') stockPorTipo[nombreCanonico].pendiente_recepcion += mts;
        else if (material.accion === 'merma') stockPorTipo[nombreCanonico].merma += mts;
        else if (material.accion === 'instalacion') {
            stockPorTipo[nombreCanonico].instalado += mts;
            if (!material.solicitado) stockPorTipo[nombreCanonico].pendiente += mts;
        }
        stockPorTipo[nombreCanonico].disponible = stockPorTipo[nombreCanonico].recibido - stockPorTipo[nombreCanonico].instalado - stockPorTipo[nombreCanonico].merma;
    });

    return stockPorTipo;
}

function actualizarStockDisplay(tipo) {
    const s = calcularStock(tipo);
    const p = tipo === 'cable' ? 'cable' : 'subconducto';
    
    if(document.getElementById(`${p}-recibido`)) document.getElementById(`${p}-recibido`).textContent = s.recibido.toFixed(1);
    if(document.getElementById(`${p}-instalado`)) document.getElementById(`${p}-instalado`).textContent = s.instalado.toFixed(1);
    if(document.getElementById(`${p}-disponible`)) document.getElementById(`${p}-disponible`).textContent = s.disponible.toFixed(1);
    
    if(tipo === 'subconducto') {
        if(document.getElementById(`${p}-pendiente-solicitar`)) document.getElementById(`${p}-pendiente-solicitar`).textContent = s.pendiente.toFixed(1);
    } else if (tipo === 'cable') {
        if(document.getElementById(`${p}-pendiente-recibir`)) document.getElementById(`${p}-pendiente-recibir`).textContent = s.pendiente_recepcion.toFixed(1);
    }
}

function mostrarMateriales(tipo) {
    const arr = filtrarPorEmpresa(tipo === 'cable' ? cables : subconductos)
        .filter(m => (parseFloat(m.metros) || 0) > 0);
    const cont = document.getElementById(`lista-${tipo}s`);
    if(!cont) return;

    if(arr.length === 0) { cont.innerHTML = '<p style="text-align:center; padding:20px; color:var(--text-secondary);">No hay registros.</p>'; return; }

    const agrupado = {};
    arr.forEach(m => {
        const rawNombre = String(m.tipoCable || m.tipoSubconducto || 'General').trim();
        if (tipo === 'cable' && !normalizarNombreCableOficial(rawNombre)) return;
        const t = tipo === 'cable' ? normalizarNombreCableOficial(rawNombre) : rawNombre;

        if(!agrupado[t]) agrupado[t] = { items: [], r:0, i:0, p:0, pr: 0, m: 0 };
        agrupado[t].items.push(m);
        
        const mts = parseFloat(m.metros) || 0;
        if(m.accion === 'entrada') agrupado[t].r += mts;
        else if (m.accion === 'pendiente_recepcion') agrupado[t].pr += mts;
        else if (m.accion === 'merma') agrupado[t].m += mts;
        else {
            agrupado[t].i += mts; 
            const isSolicitado = m.solicitado === true || m.accion === 'solicitado';
            if(!isSolicitado) agrupado[t].p += mts;
        }
    });

    // Ordenamos los cables según el orden exacto de tu Excel V16 (101001J .. 101052J)
    const clavesOrdenadas = Object.keys(agrupado).sort((a, b) => {
        const rowA = DICCIONARIO_CODIGOS.find(d => d.desc.toLowerCase() === a.toLowerCase())?.row ?? 9999;
        const rowB = DICCIONARIO_CODIGOS.find(d => d.desc.toLowerCase() === b.toLowerCase())?.row ?? 9999;
        return rowA - rowB;
    });

    let html = '';
    clavesOrdenadas.forEach(t => {
        const g = agrupado[t];
        const disp = g.r - g.i - g.m; 
        let cAlerta = 'stock-positivo', tAlerta = 'A favor';
        if(disp < 0) { cAlerta = 'stock-negativo'; tAlerta = 'Falta'; }
        else if(disp < 500) { cAlerta = 'stock-alerta'; tAlerta = 'Bajo'; }
        
        let pendHtml = tipo === 'subconducto' ? `<span>⏳ <b>Pend. Solic.:</b> ${g.p.toFixed(1)}m</span>` : `<span>⏳ <b>Pend. Recibir:</b> ${g.pr.toFixed(1)}m</span>`;
        let mermaHtml = g.m > 0 ? `<span style="color:#8E8E93;">🗑️ <b>Mermas:</b> ${g.m.toFixed(1)}m</span>` : '';

        g.items.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

        const renderCards = (itemsArray) => itemsArray.map(m => {
            const isEntrada = m.accion === 'entrada';
            const isPendienteRec = m.accion === 'pendiente_recepcion';
            const isMerma = m.accion === 'merma';
            const isInstalacion = !isEntrada && !isPendienteRec && !isMerma;
            const isSolicitado = m.solicitado === true || m.accion === 'solicitado';

            const cardClass = isEntrada ? 'card-entrada' : (isPendienteRec ? 'card-pendiente-recepcion' : (isMerma ? 'card-merma' : 'card-instalacion'));
            const icon = isEntrada ? '📥' : (isPendienteRec ? '⏳' : (isMerma ? '🗑️' : '🔧'));
            const label = isEntrada ? 'ENTRADA' : (isPendienteRec ? 'ESPERANDO ALBARÁN' : (isMerma ? 'MERMA / RETAL' : 'INSTALADO'));
            
            const badgeColor = isEntrada ? 'var(--system-green)' : (isPendienteRec ? 'var(--system-blue)' : (isMerma ? '#8E8E93' : 'var(--system-red)'));
            const badgeBg = isEntrada ? 'rgba(52,199,89,0.1)' : (isPendienteRec ? 'rgba(0,122,255,0.1)' : (isMerma ? 'rgba(142,142,147,0.1)' : 'rgba(255, 59, 48, 0.1)'));

            let badgesHtml = `<b style="font-size:12px; color:${badgeColor}; background:${badgeBg}; padding: 4px 8px; border-radius: 6px;">${icon} ${label}</b>`;
            if (tipo === 'subconducto' && isInstalacion && isSolicitado) {
                badgesHtml += `<b style="font-size:12px; color:var(--system-orange); background:rgba(255,149,0,0.1); padding: 4px 8px; border-radius: 6px; margin-left: 8px;">📦 SOLICITADO</b>`;
            }

            let actionBtns = '';
            if (tipo === 'subconducto' && isInstalacion && !isSolicitado) {
                actionBtns += `<button class="btn btn-warning w-100" style="margin-top:12px; padding:8px; font-size: 13px;" onclick="marcarSubconductoSolicitado('${m.id}')">📦 Marcar Solicitado</button>`;
            }
            const marginTopEliminar = (tipo === 'subconducto' && isInstalacion && !isSolicitado) ? '8px' : '12px';
            actionBtns += `<button class="btn btn-secondary w-100" style="margin-top:${marginTopEliminar}; padding:8px; font-size: 13px; background: var(--bg-system);" onclick="eliminarMaterial('${tipo}','${m.id}')">🗑️ Eliminar Registro</button>`;

            return `
            <div class="albaran-card ${cardClass}" id="card-${m.id}" style="box-shadow:var(--shadow-sm); border:1px solid var(--bg-system); margin-bottom: 8px; padding: 16px;">
                <div class="info-row" style="margin-bottom: 8px; align-items:center; flex-wrap:wrap; gap:4px;">
                    <div style="display:flex; align-items:center; gap:8px;">${badgesHtml} <span class="badge-empresa">${m.empresa}</span></div> 
                    <span style="font-size:16px; font-weight:800; color:var(--text-primary);">${m.metros} m</span>
                </div>
                <div class="info-row" style="color:var(--text-secondary); font-size:12px; border-top: 1px solid var(--bg-system); padding-top: 10px;">
                    <span>🏢 Obra/Origen: ${m.idObra}</span>
                    <span>📅 ${new Date(m.fecha).toLocaleDateString()}</span>
                </div>
                ${m.observaciones ? `<div class="info-row" style="margin-top:8px; font-size:12px; color:var(--text-secondary); background: var(--bg-system); padding: 6px; border-radius: 6px;"><em>📝 Obs: ${m.observaciones}</em></div>` : ''}
                ${actionBtns}
            </div>`;
        });

        let gridsHtml = '';

        if (tipo === 'subconducto') {
            const pendientes = g.items.filter(m => m.accion === 'instalacion' && !m.solicitado && m.accion !== 'solicitado');
            const historial = g.items.filter(m => !(m.accion === 'instalacion' && !m.solicitado && m.accion !== 'solicitado'));

            if(pendientes.length > 0) {
                gridsHtml += `<h4 style="margin: 16px 16px 8px 16px; color: var(--system-orange); font-size: 14px; display: flex; align-items: center; gap: 6px;">⏳ Pendientes de Solicitar (${pendientes.length})</h4>`;
                gridsHtml += `<div class="albaranes-grid" style="padding:0 16px;">${renderCards(pendientes).join('')}</div>`;
            }
            
            if(historial.length > 0) {
                gridsHtml += `<h4 style="margin: 24px 16px 8px 16px; color: var(--text-secondary); font-size: 14px; border-top: 1px solid var(--bg-system); padding-top: 16px; display: flex; align-items: center; gap: 6px;">📋 Historial (Entradas, Mermas y Solicitados)</h4>`;
                gridsHtml += `<div class="albaranes-grid" style="padding:0 16px 16px 16px;">${renderCards(historial).join('')}</div>`;
            }
        } else {
            gridsHtml = `<div class="albaranes-grid" style="padding:16px;">${renderCards(g.items).join('')}</div>`;
        }

        html += `
        <div class="tipo-section">
            <div class="tipo-header" onclick="this.nextElementSibling.style.display = this.nextElementSibling.style.display==='none'?'block':'none'">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap: 12px;">
                    <h3 style="font-size:15px; font-weight:700; line-height:1.3; color:var(--text-primary); margin:0; word-break: break-word;">${t}</h3>
                    <span class="count-badge" style="flex-shrink:0;">${g.items.length} reg. ▼</span>
                </div>
                <div class="tipo-stock">
                    <span>📥 ${g.r.toFixed(1)}m</span> <span>🔧 ${g.i.toFixed(1)}m</span>
                    ${mermaHtml}
                    ${pendHtml}
                    <span class="${cAlerta}">✅ Disp: ${disp.toFixed(1)}m (${tAlerta})</span>
                </div>
            </div>
            <div style="display:none; background: #FAFAFA;">
                ${gridsHtml}
            </div>
        </div>`;
    });
    cont.innerHTML = html;
}

function eliminarMaterial(tipo, id) {
    if(confirm('¿Eliminar registro permanentemente?')) {
        if(tipo==='cable') cables = cables.filter(c=>c.id!==id); 
        else if(tipo==='subconducto') subconductos = subconductos.filter(s=>s.id!==id);
        else materialesGenerales = materialesGenerales.filter(m=>m.id!==id); 
        guardarTodosLosDatos(); 
    }
}

// ===== GESTION DE DEVOLUCIONES =====
function inicializarBobinas() {
    document.getElementById('bobinasContainer').innerHTML = '';
    agregarBobina();
}

function agregarBobina() {
    const container = document.getElementById('bobinasContainer');
    const index = container.children.length + 1;
    
    const html = `
        <div class="bobina-item" data-bobina="${index}">
            <div class="bobina-header">
                <div class="bobina-title">Bobina ${index}</div>
                ${index > 1 ? `<button type="button" class="btn-eliminar-bobina" onclick="eliminarBobina(${index})">Eliminar</button>` : ''}
            </div>
            <div class="form-group" style="margin-top:10px;">
                <label class="checkbox-label">
                    <input type="checkbox" id="entregaVacia_${index}" name="entregaVacia_${index}">
                    <span class="checkbox-custom"></span> Entrega Vacía
                </label>
            </div>
            <div class="form-group">
                <label>Tipo de Material a Devolver *</label>
                <select id="tipoMaterial_${index}" name="tipoMaterial_${index}" required onchange="toggleCamposMaterial(${index})">
                    <option value="">Seleccionar...</option><option value="bobina_con_cable">Bobinas con cable</option><option value="bobina_vacia">Bobina vacía</option><option value="otro">Otro material</option>
                </select>
            </div>
            <div id="camposBobinaCable_${index}" class="campos-bobina" style="display: none;">
                <div class="form-group">
                    <label>Tipo Cable</label>
                    <select id="tipoCableDevolucion_${index}" name="tipoCableDevolucion_${index}">${CABLE_OPTIONS_HTML}</select>
                </div>
                <div class="form-group"><label>Matrícula</label><input type="text" id="numeroMatriculaCable_${index}" name="numeroMatriculaCable_${index}"></div>
                <div class="form-group"><label>Metros</label><input type="number" step="0.1" id="metrosCable_${index}" name="metrosCable_${index}"></div>
            </div>
            <div id="camposBobinaVacia_${index}" class="campos-bobina" style="display: none;">
                <div class="form-group">
                    <label>Tipo Cable Original</label>
                    <select id="tipoCableDevolucionVacia_${index}" name="tipoCableDevolucionVacia_${index}">${CABLE_OPTIONS_HTML}</select>
                </div>
                <div class="form-group"><label>Matrícula</label><input type="text" id="numeroMatriculaVacia_${index}" name="numeroMatriculaVacia_${index}"></div>
            </div>
            <div id="camposOtroMaterial_${index}" class="form-group" style="display: none;">
                <label>Descripción</label><input type="text" id="descripcionOtroMaterial_${index}" name="descripcionOtroMaterial_${index}">
            </div>
        </div>
    `;
    container.insertAdjacentHTML('beforeend', html);

    const check = document.getElementById(`entregaVacia_${index}`);
    const select = document.getElementById(`tipoMaterial_${index}`);
    check.addEventListener('change', function() {
        select.value = this.checked ? 'bobina_vacia' : '';
        toggleCamposMaterial(index);
    });
}

function eliminarBobina(idx) {
    const item = document.querySelector(`[data-bobina="${idx}"]`);
    if(item) item.remove();
}

function toggleCamposMaterial(idx) {
    const tipo = document.getElementById(`tipoMaterial_${idx}`).value;
    document.getElementById(`camposBobinaCable_${idx}`).style.display = 'none';
    document.getElementById(`camposBobinaVacia_${idx}`).style.display = 'none';
    document.getElementById(`camposOtroMaterial_${idx}`).style.display = 'none';
    
    if(tipo === 'bobina_con_cable') document.getElementById(`camposBobinaCable_${idx}`).style.display = 'flex';
    if(tipo === 'bobina_vacia') document.getElementById(`camposBobinaVacia_${idx}`).style.display = 'flex';
    if(tipo === 'otro') document.getElementById(`camposOtroMaterial_${idx}`).style.display = 'block';
}

function crearDevolucion(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const bobinas = document.querySelectorAll('.bobina-item');
    if(bobinas.length === 0) return mostrarToast('Añada al menos una bobina');

    const bobinasData = [];
    bobinas.forEach((b) => {
        const idx = b.dataset.bobina;
        bobinasData.push({
            entregaVacia: formData.get(`entregaVacia_${idx}`) === 'on',
            tipoMaterial: formData.get(`tipoMaterial_${idx}`),
            tipoCableDevolucion: formData.get(`tipoCableDevolucion_${idx}`) || '',
            tipoCableDevolucionVacia: formData.get(`tipoCableDevolucionVacia_${idx}`) || '',
            numeroMatriculaCable: formData.get(`numeroMatriculaCable_${idx}`) || '',
            metrosCableBobina: parseFloat(formData.get(`metrosCable_${idx}`)) || 0,
            numeroMatriculaVacia: formData.get(`numeroMatriculaVacia_${idx}`) || '',
            descripcionOtroMaterial: formData.get(`descripcionOtroMaterial_${idx}`) || ''
        });
    });

    devoluciones.push({
        id: `DEV-${Date.now().toString().slice(-6)}`,
        empresa: formData.get('empresa'),
        idObra: formData.get('idObra'), fechaEntrega: formData.get('fecha'),
        tipoInstalacion: formData.get('tipoInstalacion'), bobinas: bobinasData,
        observaciones: formData.get('observaciones') || ''
    });

    guardarTodosLosDatos(); cerrarTodosLosModales(); 
    mostrarToast('✅ Devolución registrada en la Nube');
}

function mostrarDevoluciones() {
    const cont = document.getElementById('lista-devoluciones');
    if(!cont) return;
    
    const fDev = filtrarPorEmpresa(devoluciones);
    if(fDev.length === 0) { cont.innerHTML = '<div style="text-align:center; padding:40px; color:var(--text-secondary);">No hay devoluciones</div>'; return; }
    
    let html = '';
    fDev.sort((a, b) => new Date(b.fechaEntrega) - new Date(a.fechaEntrega));

    fDev.forEach(d => {
        const total = d.bobinas.length;
        let detallesHtml = d.bobinas.map((b, i) => {
            let info = '';
            if (b.tipoMaterial === 'bobina_con_cable') {
                info = `<span style="color:var(--text-secondary);">Cable:</span> <b>${b.tipoCableDevolucion}</b><br>
                        <span style="color:var(--text-secondary);">Matrícula:</span> <b>${b.numeroMatriculaCable}</b><br>
                        <span style="color:var(--text-secondary);">Metros:</span> <b>${b.metrosCableBobina}m</b>`;
            } else if (b.tipoMaterial === 'bobina_vacia') {
                info = `<span style="color:var(--text-secondary);">Cable Original:</span> <b>${b.tipoCableDevolucionVacia}</b><br>
                        <span style="color:var(--text-secondary);">Matrícula:</span> <b>${b.numeroMatriculaVacia}</b>`;
            } else {
                info = `<span style="color:var(--text-secondary);">Descripción:</span> <b>${b.descripcionOtroMaterial}</b>`;
            }
            let estadoVacia = b.entregaVacia ? `<span style="display:inline-block; margin-top:6px; background:rgba(255,149,0,0.1); color:var(--system-orange); padding:2px 8px; border-radius:6px; font-size:11px; font-weight:bold;">ENTREGA VACÍA</span>` : '';
            let tipoBadge = b.tipoMaterial === 'bobina_con_cable' ? '🔌 Con Cable' : (b.tipoMaterial === 'bobina_vacia' ? '🕳️ Vacía' : '📦 Otro');

            return `
            <div style="background:var(--bg-system); padding:12px; border-radius:10px; margin-bottom:12px; font-size:13px; border:1px solid #E5E5EA;">
                <div style="margin-bottom:8px; display:flex; justify-content:space-between;">
                    <strong>Bobina ${i+1}</strong> <span style="font-weight:600; color:var(--system-blue);">${tipoBadge}</span>
                </div>
                ${info}
                ${estadoVacia ? `<br>${estadoVacia}` : ''}
            </div>`;
        }).join('');

        html += `
        <div class="albaran-card" id="card-${d.id}">
            <div class="albaran-header">
                <div><span class="albaran-id">${d.id}</span> <span class="badge-empresa">${d.empresa}</span></div>
                <span class="status-badge status-recibido">Completado</span>
            </div>
            <div class="albaran-info">
                <div class="info-row"><span class="info-label">Obra:</span><span class="info-value">${d.idObra}</span></div>
                <div class="info-row"><span class="info-label">Fecha:</span><span class="info-value">${new Date(d.fechaEntrega).toLocaleDateString()}</span></div>
                <div class="info-row"><span class="info-label">Bobinas:</span><span class="info-value">${total}</span></div>
                ${d.observaciones ? `<div class="info-row" style="margin-top:8px; font-size:12px; color:var(--text-secondary);"><em>Nota: ${d.observaciones}</em></div>` : ''}
            </div>
            <div id="detalles-${d.id}" style="display:none; margin-top:16px; border-top:1px solid var(--bg-system); padding-top:16px;">
                ${detallesHtml}
            </div>
            <div class="albaran-actions">
                <button class="btn btn-info w-100" onclick="const el = document.getElementById('detalles-${d.id}'); if(el.style.display==='none'){el.style.display='block'; this.innerText='Ocultar Bobinas';}else{el.style.display='none'; this.innerText='Ver Bobinas';}">Ver Bobinas</button>
                <button class="btn btn-secondary w-100" onclick="eliminarDevolucion('${d.id}')">🗑️ Eliminar</button>
            </div>
        </div>`;
    });
    cont.innerHTML = html;
}

function eliminarDevolucion(id) {
    if(confirm('¿Eliminar devolución?')) { devoluciones = devoluciones.filter(d=>d.id!==id); guardarTodosLosDatos(); }
}

// ===== EXCEL PREVIEW INTELIGENTE (BACKORDERS Y FALTANTES) =====
function limpiarTablaHtmlCeros(tablaHtml) {
    if (!tablaHtml) return '';
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = tablaHtml;
    tempDiv.querySelectorAll('tr').forEach((tr, idx) => {
        if (idx === 0 || tr.querySelector('th')) return;
        const celdas = tr.querySelectorAll('td');
        if (celdas.length > 0) {
            const ultimaCelda = celdas[celdas.length - 1].textContent.trim();
            const num = parseFloat(ultimaCelda.replace(',', '.'));
            if (isNaN(num) || num <= 0) {
                tr.remove();
            }
        }
    });
    return tempDiv.innerHTML;
}

function verArchivoAlbaran(id) {
    const a = albaranes.find(x => x.id === id);
    if(!a) return mostrarToast('❌ El albarán no está disponible.');
    
    const pendingCables = cables.filter(c => c.idAlbaranAsociado === id && c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
    const pendingSub = subconductos.filter(s => s.idAlbaranAsociado === id && s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
    const pendingMat = materialesGenerales.filter(m => m.idAlbaranAsociado === id && m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);

    let contenido = '';
    
    if (a.isBackorder || (a.materialFaltante && String(a.materialFaltante).trim() !== "")) {
        let htmlResumen = '<table class="table-preview" style="margin-bottom:0;"><tr><th style="background:rgba(255,149,0,0.1); color:var(--system-orange);">Tipo de Material / Artículo</th><th style="background:rgba(255,149,0,0.1); color:var(--system-orange);">Cantidad</th></tr>';
        
        pendingCables.forEach(c => htmlResumen += `<tr><td>🔌 ${c.tipoCable}</td><td><b>${c.metros} m</b></td></tr>`);
        pendingSub.forEach(s => htmlResumen += `<tr><td>🛡️ ${s.tipoSubconducto}</td><td><b>${s.metros} m</b></td></tr>`);
        pendingMat.forEach(m => htmlResumen += `<tr><td>🛒 ${m.descripcion}</td><td><b>${m.cantidad} u</b></td></tr>`);
        htmlResumen += '</table>';
        
        contenido = `
        <div style="background: #FFF; border: 2px solid var(--system-orange); border-radius: var(--radius-md); margin-bottom: 16px; overflow: hidden;">
            <div style="background: var(--system-orange); color: white; padding: 12px 16px; font-weight: bold; display: flex; align-items: center; gap: 8px;">
                🔄 Resumen de Material Pendiente
            </div>
            <div class="excel-preview" style="border: none; border-radius: 0; max-height: none;">
                ${(pendingCables.length || pendingSub.length || pendingMat.length) ? htmlResumen : '<p style="padding:16px;">Sin items vinculados en la base de datos.</p>'}
            </div>
            ${a.materialFaltante ? `
            <div style="padding: 12px 16px; background: rgba(255,149,0,0.05); font-size: 13px; color: var(--text-primary); border-top: 1px solid rgba(255,149,0,0.1);">
                <b>Nota:</b> ${a.materialFaltante}
            </div>` : ''}
        </div>`;

        if (a.archivo && (a.archivo.tablaHtml || a.archivo.base64)) {
            let originalContent = a.archivo.tablaHtml ? `<div class="excel-preview">${limpiarTablaHtmlCeros(a.archivo.tablaHtml)}</div>` : `<embed src="${a.archivo.base64}" type="application/pdf" width="100%" height="400px">`;
            contenido += `
            <button class="btn btn-secondary w-100" onclick="document.getElementById('original-file-${a.id}').style.display='block'; this.style.display='none';">📄 Ver Albarán Original Completo</button>
            <div id="original-file-${a.id}" style="display:none; margin-top: 16px; animation: fadeIn 0.3s ease;">
                ${originalContent}
            </div>`;
        }
    } 
    else {
        if (a.archivo && a.archivo.tablaHtml) {
            contenido = `<div class="excel-preview">${limpiarTablaHtmlCeros(a.archivo.tablaHtml)}</div>`;
        } else if (a.archivo && a.archivo.base64) {
            contenido = `<embed src="${a.archivo.base64}" type="application/pdf" width="100%" height="400px">`;
        } else {
            contenido = `<p style="padding:16px; text-align:center;">No hay archivo adjunto.</p>`;
        }
    }

    const modalHtml = `
    <div id="modalVerArchivo" class="modal active">
        <div class="modal-content" style="max-width: 800px;">
            <div class="modal-header">
                <h3 style="font-size:16px;">📄 ${a.id} - Detalles</h3>
                <button class="modal-close" onclick="document.getElementById('modalVerArchivo').remove()">&times;</button>
            </div>
            <div class="modal-body" style="padding: 20px;">
                ${contenido}
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

// ===== BUSCADOR EN TIEMPO REAL =====
function abrirBuscador() {
    document.getElementById('modalBuscador').classList.add('active');
    document.getElementById('buscarObra').value = '';
    document.getElementById('resultados-busqueda').innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-secondary);">💡 Escribe para buscar...</div>';
    setTimeout(() => document.getElementById('buscarObra').focus(), 100);
}

function buscarEnTiempoReal() {
    const termino = document.getElementById('buscarObra').value.trim().toLowerCase();
    const container = document.getElementById('resultados-busqueda');
    if (termino.length < 2) { container.innerHTML = '<div style="text-align:center; padding:20px; color:var(--text-secondary);">💡 Escribe para buscar...</div>'; return; }
    
    const rAlb = filtrarPorEmpresa(albaranes).filter(a => a.idObra.toLowerCase().includes(termino) || a.id.toLowerCase().includes(termino));
    const rCab = filtrarPorEmpresa(cables).filter(c => (c.idObra||'').toLowerCase().includes(termino));
    const rSub = filtrarPorEmpresa(subconductos).filter(s => (s.idObra||'').toLowerCase().includes(termino));
    const rMat = filtrarPorEmpresa(materialesGenerales).filter(m => (m.descripcion||'').toLowerCase().includes(termino) || (m.idObra||'').toLowerCase().includes(termino));
    const rDev = filtrarPorEmpresa(devoluciones).filter(d => d.idObra.toLowerCase().includes(termino) || d.id.toLowerCase().includes(termino));
    
    if (rAlb.length === 0 && rCab.length === 0 && rSub.length === 0 && rDev.length === 0 && rMat.length === 0) { 
        container.innerHTML = '<div style="text-align:center; padding:20px;">🔍 Sin resultados en esta empresa</div>'; 
        return; 
    }
    
    let html = '';
    if (rAlb.length > 0) {
        html += '<h4 style="margin-top:10px;">Albaranes</h4>';
        rAlb.forEach(a => { html += `<div class="resultado-item" onclick="irAElemento('albaran', '${a.id}')"><strong>${a.id}</strong> - Obra: ${a.idObra} (${a.estado})</div>`; });
    }
    if (rCab.length > 0) {
        html += '<h4 style="margin-top:10px;">Cables</h4>';
        rCab.forEach(c => { html += `<div class="resultado-item" onclick="irAElemento('cables', '${c.id}')"><strong>${c.tipoCable}</strong> - Obra: ${c.idObra} (${c.metros}m)</div>`; });
    }
    if (rSub.length > 0) {
        html += '<h4 style="margin-top:10px;">Subconductos</h4>';
        rSub.forEach(s => { html += `<div class="resultado-item" onclick="irAElemento('subconductos', '${s.id}')"><strong>${s.tipoSubconducto}</strong> - Obra: ${s.idObra} (${s.metros}m)</div>`; });
    }
    if (rMat.length > 0) {
        html += '<h4 style="margin-top:10px;">Materiales Gen.</h4>';
        rMat.forEach(m => { html += `<div class="resultado-item" onclick="irAElemento('materiales', '${m.id}')"><strong>${m.descripcion}</strong> - Obra: ${m.idObra} (${m.cantidad})</div>`; });
    }
    if (rDev.length > 0) {
        html += '<h4 style="margin-top:10px;">Devoluciones</h4>';
        rDev.forEach(d => { html += `<div class="resultado-item" onclick="irAElemento('devoluciones', '${d.id}')"><strong>${d.id}</strong> - Obra: ${d.idObra}</div>`; });
    }
    container.innerHTML = html;
}

// ===== EXPORTAR / IMPORTAR DATOS =====
function exportarDatos() {
    try {
        const datos = { timestamp: new Date().toISOString(), albaranes, cables, subconductos, materialesGenerales, devoluciones };
        const blob = new Blob([JSON.stringify(datos, null, 2)], {type: 'application/json'});
        const link = document.createElement('a'); link.href = URL.createObjectURL(blob);
        link.download = `Backup_Materiales_${new Date().toLocaleDateString().replace(/\//g,'-')}.json`;
        link.click();
        mostrarToast('✅ Backup descargado con éxito');
    } catch(e) { mostrarToast('❌ Error exportando'); }
}

function abrirImportar() {
    const input = document.createElement('input'); 
    input.type = 'file'; 
    input.accept = 'application/json,.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(ev) {
                try {
                    let content = ev.target.result.trim();
                    if (content.charCodeAt(0) === 0xFEFF) { content = content.slice(1); }
                    
                    const d = JSON.parse(content);
                    if (typeof d !== 'object' || d === null) throw new Error('No es JSON');
                    
                    if (confirm('⚠️ ¿Sobrescribir datos locales y en la nube con este archivo?')) {
                        let importAlbaranes = Array.isArray(d.albaranes) ? d.albaranes : [];
                        importAlbaranes.forEach(a => {
                            if (a.archivo && a.archivo.base64 && a.archivo.base64.length > 100) { a.archivo.base64 = ""; }
                        });
                        albaranes = importAlbaranes;
                        
                        cables = Array.isArray(d.cables) ? d.cables : [];
                        subconductos = Array.isArray(d.subconductos) ? d.subconductos : [];
                        materialesGenerales = Array.isArray(d.materialesGenerales) ? d.materialesGenerales : [];
                        devoluciones = Array.isArray(d.devoluciones) ? d.devoluciones : [];
                        
                        guardarTodosLosDatos(); 
                        actualizarContadores(); 
                        cambiarTab('pendientes');
                        mostrarToast('✅ Datos importados y guardados de forma segura');
                    }
                } catch(err) { 
                    mostrarToast('❌ Archivo corrupto o límite superado'); 
                }
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

// ===== REPORTES PDF (CON CABLES INCLUIDOS Y EDITOR PREVIO EN MAT. EN CAMINO) =====
let datosReporteEditables = [];

function obtenerDatosPendientesEnCamino(tipoReporte) {
    const agrupado = {};

    // Si es 'cables_pendientes' o 'materiales_pendientes' (Mat. en Camino incluye TODO lo pendiente: cables, subconductos y materiales)
    if (tipoReporte === 'cables_pendientes' || tipoReporte === 'materiales_pendientes') {
        const cabsPend = filtrarPorEmpresa(cables).filter(c => c.accion === 'pendiente_recepcion' && (parseFloat(c.metros) || 0) > 0);
        cabsPend.forEach(c => {
            const t = (c.tipoCable || 'Sin nombre').toUpperCase().trim();
            const key = 'CAB|' + t;
            if (!agrupado[key]) agrupado[key] = { articulo: `🔌 ${t}`, articuloLimpio: t, cantidad: 0, unidad: 'm' };
            agrupado[key].cantidad += parseFloat(c.metros) || 0;
        });
    }

    if (tipoReporte === 'materiales_pendientes') {
        const subsPend = filtrarPorEmpresa(subconductos).filter(s => s.accion === 'pendiente_recepcion' && (parseFloat(s.metros) || 0) > 0);
        subsPend.forEach(s => {
            const t = (s.tipoSubconducto || 'Sin nombre').toUpperCase().trim();
            const key = 'SUB|' + t;
            if (!agrupado[key]) agrupado[key] = { articulo: `🛡️ ${t}`, articuloLimpio: t, cantidad: 0, unidad: 'm' };
            agrupado[key].cantidad += parseFloat(s.metros) || 0;
        });

        const matsPend = filtrarPorEmpresa(materialesGenerales).filter(m => m.accion === 'pendiente_recepcion' && (parseFloat(m.cantidad) || 0) > 0);
        matsPend.forEach(m => {
            const t = (m.descripcion || 'Sin nombre').toUpperCase().trim();
            const key = 'MAT|' + t;
            if (!agrupado[key]) agrupado[key] = { articulo: `🛒 ${t}`, articuloLimpio: t, cantidad: 0, unidad: 'u' };
            agrupado[key].cantidad += parseFloat(m.cantidad) || 0;
        });
    }

    return Object.values(agrupado)
        .filter(item => item.cantidad > 0)
        .sort((a, b) => a.articuloLimpio.localeCompare(b.articuloLimpio));
}

function renderFilaReporteEditable(nombre, cantidad, unidad) {
    const safeNombre = String(nombre).toUpperCase().replace(/"/g, '&quot;');
    return `
        <tr class="fila-rep-editable" style="border-bottom: 1px solid #eee;">
            <td style="padding: 6px; text-align: center; width: 36px;">
                <input type="checkbox" class="rep-incluir" checked title="Desmarca para no incluir en el PDF">
            </td>
            <td style="padding: 6px; font-size: 12px;">
                <input type="text" class="rep-nombre" value="${safeNombre}" style="width: 100%; border: 1px solid transparent; background: transparent; font-size: 12px; padding: 4px;">
            </td>
            <td style="padding: 6px; width: 100px; text-align: center; white-space: nowrap;">
                <input type="number" class="rep-cantidad" min="1" step="1" value="${Math.round(cantidad)}" oninput="this.value = this.value.replace(/[^0-9]/g, '')" style="width: 65px; padding: 4px; text-align: center; border: 1px solid #ccc; border-radius: 4px; font-weight: bold;">
                <span style="font-size: 11px; color: var(--text-secondary);">${unidad}</span>
                <input type="hidden" class="rep-unidad" value="${unidad}">
            </td>
        </tr>
    `;
}

function filtrarOpcionesCatalogoReporte() {
    const q = (document.getElementById('filtroSelectRepMat')?.value || '').toLowerCase();
    const sel = document.getElementById('selectNuevoMatReporte');
    if (!sel) return;
    sel.innerHTML = DICCIONARIO_CODIGOS
        .filter(d => {
            if (d.tipo === 'cabecera') return false;
            if (reporteActual === 'cables_pendientes' && d.tipo !== 'cable') return false;
            return d.cod.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q);
        })
        .map(d => `<option value="${d.row}">${d.cod} - ${d.desc}</option>`)
        .join('');
}
window.filtrarOpcionesCatalogoReporte = filtrarOpcionesCatalogoReporte;

function agregarMaterialExtraAlReporte() {
    const sel = document.getElementById('selectNuevoMatReporte');
    const qtyInput = document.getElementById('cantNuevoMatReporte');
    if (!sel || sel.value === '') return;

    const item = DICCIONARIO_CODIGOS.find(d => d.row === parseInt(sel.value));
    const cant = parseInt(qtyInput.value) || 0;
    if (!item || cant <= 0) return mostrarToast('❌ Indica una cantidad válida mayor a 0');

    const unidad = (item.tipo === 'cable' || item.tipo === 'subconducto') ? 'm' : 'u';
    const nombreUpper = item.desc.toUpperCase().trim();
    const tbody = document.getElementById('tablaReporteEditableBody');
    if (!tbody) return;

    // Quitamos el aviso de tabla vacía si lo hubiera
    const filaVacia = tbody.querySelector('.fila-rep-vacia');
    if (filaVacia) filaVacia.remove();

    // Si ya existe en la lista, le sumamos la cantidad y nos aseguramos de que quede marcado
    let existente = false;
    tbody.querySelectorAll('.fila-rep-editable').forEach(tr => {
        const nomInput = tr.querySelector('.rep-nombre');
        if (nomInput && nomInput.value.trim().toUpperCase() === nombreUpper) {
            const cantEl = tr.querySelector('.rep-cantidad');
            const checkEl = tr.querySelector('.rep-incluir');
            cantEl.value = (parseInt(cantEl.value) || 0) + cant;
            if (checkEl) checkEl.checked = true;
            existente = true;
        }
    });

    if (!existente) {
        tbody.insertAdjacentHTML('beforeend', renderFilaReporteEditable(nombreUpper, cant, unidad));
        // Hacemos scroll hacia abajo para que veas la nueva fila recién añadida
        const contenedorTabla = tbody.closest('div');
        if (contenedorTabla) contenedorTabla.scrollTop = contenedorTabla.scrollHeight;
    }

    qtyInput.value = 1;
    mostrarToast(`➕ Añadido al reporte: ${cant}${unidad}`);
}
window.agregarMaterialExtraAlReporte = agregarMaterialExtraAlReporte;

function abrirModalReportes(tipo) {
    reporteActual = tipo;
    const modal = document.getElementById('modalReportes');
    const modalBody = modal.querySelector('.modal-body') || modal.querySelector('.modal-content');

    let editorDiv = document.getElementById('editorPreReporteContainer');
    if (!editorDiv) {
        editorDiv = document.createElement('div');
        editorDiv.id = 'editorPreReporteContainer';
        editorDiv.style.marginBottom = '16px';
        const actions = modalBody.querySelector('.form-actions') || modalBody.lastElementChild;
        modalBody.insertBefore(editorDiv, actions);
    }

    if (tipo === 'materiales_pendientes' || tipo === 'cables_pendientes') {
        datosReporteEditables = obtenerDatosPendientesEnCamino(tipo);
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) modalContent.style.maxWidth = '720px';

        const filas = datosReporteEditables.length > 0
            ? datosReporteEditables.map(item => renderFilaReporteEditable(item.articuloLimpio, item.cantidad, item.unidad)).join('')
            : `<tr class="fila-rep-vacia"><td colspan="3" style="padding: 16px; text-align: center; color: var(--text-secondary); font-size: 12px;">No hay materiales pendientes en camino. Puedes añadir cualquiera desde el catálogo inferior.</td></tr>`;

        const opcionesCatalogo = DICCIONARIO_CODIGOS
            .filter(d => d.tipo !== 'cabecera' && (tipo !== 'cables_pendientes' || d.tipo === 'cable'))
            .map(d => `<option value="${d.row}">${d.cod} - ${d.desc}</option>`)
            .join('');

        editorDiv.style.display = 'block';
        editorDiv.innerHTML = `
            <div style="background: var(--bg-system); padding: 12px; border-radius: 10px; border: 1px solid #E5E5EA;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 8px; flex-wrap: wrap; gap: 4px;">
                    <strong style="font-size: 13px;">✏️ Revisar / Ajustar antes de generar el PDF:</strong>
                    <span style="font-size: 11px; color: var(--text-secondary);">Desmarca, ajusta o añade material extra</span>
                </div>
                <div style="max-height: 240px; overflow-y: auto; background: #fff; border-radius: 8px; border: 1px solid #ddd; margin-bottom: 10px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead>
                            <tr style="background: #f0f0f5; font-size: 11px; text-align: left;">
                                <th style="padding: 6px; text-align: center;">Pedir</th>
                                <th style="padding: 6px;">Material / Cable / Subconducto</th>
                                <th style="padding: 6px; text-align: center;">Cantidad</th>
                            </tr>
                        </thead>
                        <tbody id="tablaReporteEditableBody">
                            ${filas}
                        </tbody>
                    </table>
                </div>
                <div style="background: #fff; padding: 10px; border-radius: 8px; border: 1px dashed #bbb;">
                    <label style="font-size: 12px; font-weight: 600; display: block; margin-bottom: 6px;">➕ Añadir otro material o cable del catálogo al reporte:</label>
                    <input type="text" id="filtroSelectRepMat" placeholder="🔍 Buscar en el catálogo por código o nombre (ej: PKP, 101014J, FOSC)..." oninput="filtrarOpcionesCatalogoReporte()" style="width: 100%; padding: 6px 8px; margin-bottom: 6px; border: 1px solid #ccc; border-radius: 6px; font-size: 12px;">
                    <div style="display: flex; gap: 6px; align-items: center;">
                        <select id="selectNuevoMatReporte" style="flex: 1; padding: 6px; border: 1px solid #ccc; border-radius: 6px; font-size: 12px; max-width: 70%;">
                            ${opcionesCatalogo}
                        </select>
                        <input type="number" id="cantNuevoMatReporte" min="1" step="1" value="1" oninput="this.value = this.value.replace(/[^0-9]/g, '')" style="width: 70px; padding: 6px; border: 1px solid #ccc; border-radius: 6px; text-align: center;">
                        <button type="button" class="btn btn-info" style="padding: 6px 12px; font-size: 12px;" onclick="agregarMaterialExtraAlReporte()">Añadir</button>
                    </div>
                </div>
            </div>
        `;
    } else {
        editorDiv.style.display = 'none';
        editorDiv.innerHTML = '';
    }

    modal.classList.add('active');
}

function iniciarGeneracionReporte() {
    // Antes de cerrar el modal, capturamos lo que el usuario haya editado o desmarcado en la tabla previa
    let datosPersonalizados = null;
    if (reporteActual === 'materiales_pendientes' || reporteActual === 'cables_pendientes') {
        const filasDom = document.querySelectorAll('#tablaReporteEditableBody .fila-rep-editable');
        datosPersonalizados = [];
        filasDom.forEach(tr => {
            const incluir = tr.querySelector('.rep-incluir')?.checked;
            const nombre = tr.querySelector('.rep-nombre')?.value.trim();
            const cant = parseFloat(tr.querySelector('.rep-cantidad')?.value) || 0;
            const unidad = tr.querySelector('.rep-unidad')?.value || 'u';
            if (incluir && nombre && cant > 0) {
                datosPersonalizados.push({ articulo: nombre, cantidad: cant, unidad: unidad });
            }
        });
    }

    cerrarTodosLosModales();
    mostrarToast('⏳ Generando PDF, por favor espere...');
    
    setTimeout(() => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        const sufijoEmpresa = empresaActiva === 'Todas' ? '(GLOBAL)' : `(${empresaActiva.toUpperCase()})`;
        
        doc.setFont('helvetica');
        doc.setFontSize(20); doc.setTextColor(255, 85, 0); doc.text('Redes Carreras S.L.', 20, 30);
        doc.setFontSize(16); doc.setTextColor(0, 0, 0); 
        
        let tituloReporte = reporteActual.toUpperCase();
        if(reporteActual === 'cables_pendientes') tituloReporte = "CABLES EN CAMINO (LIMBO)";
        if(reporteActual === 'materiales_pendientes') tituloReporte = "MATERIAL Y CABLES EN CAMINO";
        if(reporteActual === 'materiales') tituloReporte = "STOCK DE MATERIALES (FERRETERÍA)";
        
        doc.text(`Reporte: ${tituloReporte} ${sufijoEmpresa}`, 20, 45);
        doc.setFontSize(10); doc.setTextColor(100, 100, 100); doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 20, 55);
        
        let yPos = 70;
        let datos = [];
        
        if(reporteActual === 'pendientes') datos = filtrarPorEmpresa(albaranes).filter(a=>a.estado==='pendiente');
        else if(reporteActual === 'recibidos') datos = filtrarPorEmpresa(albaranes).filter(a=>a.estado==='recibido' && (!a.materialFaltante || String(a.materialFaltante).trim() === ""));
        else if(reporteActual === 'faltantes') datos = filtrarPorEmpresa(albaranes).filter(a => a.estado === 'recibido' && a.materialFaltante && String(a.materialFaltante).trim() !== "");
        else if(reporteActual === 'completo') datos = filtrarPorEmpresa(albaranes);
        else if(reporteActual === 'cables') {
            const stock = calcularStockPorTipo('cable');
            datos = Object.keys(stock).map(k => ({ tipo: k, ...stock[k] })).filter(d => d.recibido > 0 || d.instalado > 0 || d.disponible !== 0);
        }
        else if(reporteActual === 'subconductos') {
            const stock = calcularStockPorTipo('subconducto');
            datos = Object.keys(stock).map(k => ({ tipo: k, ...stock[k] })).filter(d => d.recibido > 0 || d.instalado > 0 || d.disponible !== 0);
        }
        else if(reporteActual === 'devoluciones') datos = filtrarPorEmpresa(devoluciones);
        else if(reporteActual === 'cables_pendientes' || reporteActual === 'materiales_pendientes') {
            datos = datosPersonalizados !== null ? datosPersonalizados : obtenerDatosPendientesEnCamino(reporteActual);
        }
        else if(reporteActual === 'materiales') {
            const fMat = filtrarPorEmpresa(materialesGenerales).filter(m => (parseFloat(m.cantidad) || 0) > 0);
            const agrupado = {};
            fMat.forEach(m => {
                const t = m.descripcion || 'Sin nombre';
                if(!agrupado[t]) agrupado[t] = { tipo: t, entrada:0, salida:0, disponible:0 };
                if(m.accion === 'entrada') agrupado[t].entrada += m.cantidad;
                if(m.accion === 'instalacion') agrupado[t].salida += m.cantidad;
            });
            datos = Object.values(agrupado).map(item => {
                item.disponible = item.entrada - item.salida;
                return item;
            }).filter(item => item.entrada > 0 || item.salida > 0);
            datos.sort((a, b) => a.tipo.localeCompare(b.tipo));
        }

        if(datos.length === 0) {
            doc.setFontSize(12); doc.setTextColor(0,0,0); doc.text('No hay registros seleccionados para este reporte.', 20, yPos);
        } else {
            doc.setFillColor(255, 85, 0); doc.rect(20, yPos - 8, 170, 8, 'F');
            doc.setTextColor(255, 255, 255); doc.setFontSize(10);
            
            if (reporteActual === 'cables' || reporteActual === 'subconductos' || reporteActual === 'materiales') {
                doc.text('Tipo de Material / Artículo', 22, yPos - 2); 
                doc.text('Entrada', 122, yPos - 2); 
                doc.text('Gastado', 142, yPos - 2); 
                doc.text('Disponible', 162, yPos - 2);
            } else if (reporteActual === 'cables_pendientes' || reporteActual === 'materiales_pendientes') {
                doc.text('Artículo / Cable / Subconducto', 22, yPos - 2);
                doc.text('Cantidad a Pedir', 150, yPos - 2);
            } else if (reporteActual === 'devoluciones') {
                doc.text('ID Dev', 22, yPos - 2); doc.text('Obra', 60, yPos - 2); doc.text('Bobinas', 110, yPos - 2); doc.text('Fecha', 150, yPos - 2);
            } else {
                doc.text('Obra', 22, yPos - 2); 
                doc.text('Fecha', 75, yPos - 2); 
                doc.text('Estado', 115, yPos - 2); 
                doc.text('Cuenta', 155, yPos - 2);
            }

            yPos += 8; 

            datos.forEach((d, i) => {
                doc.setFontSize(9);
                let textLines = [];
                let rowHeight = 8;
                
                if (reporteActual === 'cables' || reporteActual === 'subconductos' || reporteActual === 'materiales') {
                    textLines = doc.splitTextToSize(String(d.tipo), 95); 
                    rowHeight = Math.max(8, textLines.length * 5 + 2);
                } else if (reporteActual === 'cables_pendientes' || reporteActual === 'materiales_pendientes') {
                    textLines = doc.splitTextToSize(String(d.articulo), 120);
                    rowHeight = Math.max(8, textLines.length * 5 + 2);
                } else if (reporteActual === 'devoluciones') {
                    textLines = [String(d.id)];
                } else {
                    textLines = doc.splitTextToSize(String(d.idObra), 45);
                    rowHeight = Math.max(8, textLines.length * 5 + 2);
                }
                
                if(yPos + rowHeight > 280) { doc.addPage(); yPos = 20; }
                if (i % 2 === 0) { doc.setFillColor(245, 241, 230); doc.rect(20, yPos - 6, 170, rowHeight, 'F'); }
                
                if (reporteActual === 'cables' || reporteActual === 'subconductos' || reporteActual === 'materiales') {
                    doc.setTextColor(0, 0, 0);
                    doc.text(textLines, 22, yPos); 
                    
                    let suffix = reporteActual === 'materiales' ? 'u' : 'm';
                    let valEntrada = d.recibido !== undefined ? d.recibido : d.entrada;
                    let valSalida = d.instalado !== undefined ? d.instalado : d.salida;

                    doc.text(`${valEntrada.toFixed(1)}${suffix}`, 122, yPos);
                    doc.text(`${valSalida.toFixed(1)}${suffix}`, 142, yPos); 
                    
                    if (d.disponible < 0) {
                        doc.setTextColor(220, 38, 38); 
                        doc.text(`${d.disponible.toFixed(1)}${suffix} (Falta)`, 162, yPos);
                    } else {
                        doc.setTextColor(5, 150, 105); 
                        doc.text(`${d.disponible.toFixed(1)}${suffix} (OK)`, 162, yPos);
                    }
                    doc.setTextColor(0, 0, 0);
                } else if (reporteActual === 'cables_pendientes' || reporteActual === 'materiales_pendientes') {
                    doc.setTextColor(0, 0, 0);
                    doc.text(textLines, 22, yPos);
                    doc.setTextColor(0, 122, 255); 
                    
                    let qtyString = Number.isInteger(d.cantidad) ? d.cantidad.toString() : d.cantidad.toFixed(1);
                    doc.text(`${qtyString} ${d.unidad}`, 150, yPos);
                    doc.setTextColor(0, 0, 0);
                } else if (reporteActual === 'devoluciones') {
                    doc.setTextColor(0, 0, 0);
                    doc.text(textLines, 22, yPos); 
                    doc.text(String(d.idObra).substring(0, 20), 60, yPos);
                    doc.text(`${d.bobinas.length} bobina(s)`, 110, yPos); 
                    doc.text(new Date(d.fechaEntrega).toLocaleDateString(), 150, yPos);
                } else {
                    doc.setTextColor(0, 0, 0);
                    doc.text(textLines, 22, yPos);
                    doc.text(new Date(d.fecha).toLocaleDateString(), 75, yPos);
                    doc.text(String(d.materialFaltante ? 'FALTANTE' : d.estado).toUpperCase(), 115, yPos); 
                    doc.text(String(d.cuentaCargo || '').substring(0, 20), 155, yPos);
                }
                yPos += rowHeight;
            });
        }
        
        let nombreEmpresaPdf = empresaActiva === 'Todas' ? 'GLOBAL' : empresaActiva;
        doc.save(`Reporte_${reporteActual}_${nombreEmpresaPdf}_${new Date().toISOString().split('T')[0]}.pdf`);
        mostrarToast('✅ PDF Generado con éxito');
    }, 100);
}

// ===== EVENT LISTENERS Y CERRADO DE MODALES =====
function configurarEventListeners() {
    document.getElementById('btnBuscar').addEventListener('click', abrirBuscador);
    document.querySelectorAll('.tab-btn').forEach(btn => btn.addEventListener('click', () => cambiarTab(btn.dataset.tab)));
    
    // CONEXIÓN DEL FORMULARIO DE GENERACIÓN EXCEL
    document.getElementById('formGenerarAlbaran').addEventListener('submit', generarExcelYRegistrar);
    
    document.getElementById('formEditarAlbaran').addEventListener('submit', guardarEdicionAlbaran);
    
    document.getElementById('btnEntradaCable').addEventListener('click', () => { document.getElementById('modalEntradaCable').classList.add('active'); establecerFechaActual(); });
    document.getElementById('btnNuevoCableInstalacion').addEventListener('click', () => { document.getElementById('modalNuevoCable').classList.add('active'); establecerFechaActual(); });
    
    document.getElementById('btnMermaCable').addEventListener('click', () => { document.getElementById('modalMermaCable').classList.add('active'); establecerFechaActual(); });
    document.getElementById('formMermaCable').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterial('cable', new FormData(e.target), 'merma'); cerrarTodosLosModales(); });

    document.getElementById('formEntradaCable').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterial('cable', new FormData(e.target), 'entrada'); cerrarTodosLosModales(); });
    document.getElementById('formNuevoCable').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterial('cable', new FormData(e.target), 'instalacion'); cerrarTodosLosModales(); });

    document.getElementById('btnEntradaSubconducto').addEventListener('click', () => { document.getElementById('modalEntradaSubconducto').classList.add('active'); establecerFechaActual(); });
    document.getElementById('btnNuevoSubconductoInstalacion').addEventListener('click', () => { document.getElementById('modalNuevoSubconducto').classList.add('active'); establecerFechaActual(); });
    document.getElementById('formEntradaSubconducto').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterial('subconducto', new FormData(e.target), 'entrada'); cerrarTodosLosModales(); });
    document.getElementById('formNuevoSubconducto').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterial('subconducto', new FormData(e.target), 'instalacion'); cerrarTodosLosModales(); });

    document.getElementById('btnNuevaDevolucion').addEventListener('click', () => { document.getElementById('modalNuevaDevolucion').classList.add('active'); inicializarBobinas(); establecerFechaActual(); });
    document.getElementById('formNuevaDevolucion').addEventListener('submit', crearDevolucion);

    document.getElementById('formEntradaMaterial').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterialGeneral(new FormData(e.target), 'entrada'); });
    document.getElementById('formSalidaMaterial').addEventListener('submit', (e) => { e.preventDefault(); agregarMaterialGeneral(new FormData(e.target), 'instalacion'); });

    document.querySelectorAll('.modal').forEach(modal => {
        // modal.addEventListener('click', function(e) { if (e.target === modal) cerrarTodosLosModales(); });
    });
}

// ============================================================================
// EXPORTACIONES GLOBALES AL FINAL EXACTAMENTE COMO LAS TIENES
// ============================================================================

window.abrirModalNuevoAlbaranGenerador = abrirModalNuevoAlbaranGenerador;
window.agregarLineaManualGenerador = agregarLineaManualGenerador;
window.generarExcelYRegistrar = generarExcelYRegistrar;
window.guardarEdicionAlbaran = guardarEdicionAlbaran;
window.abrirModalRecepcion = abrirModalRecepcion;
window.toggleDetalleFaltante = toggleDetalleFaltante;
window.confirmarRecepcion = confirmarRecepcion;
window.resolicitarFaltante = resolicitarFaltante;
window.eliminarAlbaran = eliminarAlbaran;
window.actualizarOpcionesMaterialesGral = actualizarOpcionesMaterialesGral;
window.calcularTotalSubconducto = calcularTotalSubconducto;
window.marcarSubconductoSolicitado = marcarSubconductoSolicitado;
window.eliminarMaterial = eliminarMaterial;
window.agregarBobina = agregarBobina;
window.eliminarBobina = eliminarBobina;
window.toggleCamposMaterial = toggleCamposMaterial;
window.eliminarDevolucion = eliminarDevolucion;
window.verArchivoAlbaran = verArchivoAlbaran;
window.abrirBuscador = abrirBuscador;
window.buscarEnTiempoReal = buscarEnTiempoReal;
window.exportarDatos = exportarDatos;
window.abrirImportar = abrirImportar;
window.abrirModalReportes = abrirModalReportes;
window.iniciarGeneracionReporte = iniciarGeneracionReporte;
window.cambiarEmpresaActiva = cambiarEmpresaActiva;

function cerrarTodosLosModales() { 
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active')); 
    document.querySelectorAll('form').forEach(f => f.reset());
}

window.cerrarModal = cerrarTodosLosModales;
window.cerrarModalCable = cerrarTodosLosModales;
window.cerrarModalEntradaCable = cerrarTodosLosModales;
window.cerrarModalSubconducto = cerrarTodosLosModales;
window.cerrarModalEntradaSubconducto = cerrarTodosLosModales;
window.cerrarModalDevolucion = cerrarTodosLosModales;
window.cerrarModalRecepcion = cerrarTodosLosModales;
window.cerrarModalBuscador = cerrarTodosLosModales;
window.cerrarModalReportes = cerrarTodosLosModales;
window.cerrarModalVerArchivo = () => { const m = document.getElementById('modalVerArchivo'); if(m) m.remove(); };
window.abrirModalEntradaMaterial = abrirModalEntradaMaterial;
window.abrirModalSalidaMaterial = abrirModalSalidaMaterial;

function establecerFechaActual() {
    const hoy = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[type="date"]').forEach(el => { if(!el.value) el.value = hoy; });
}

function mostrarToast(mensaje) {
    const container = document.getElementById('toast-container');
    const t = document.createElement('div'); t.className = 'toast'; t.textContent = mensaje;
    container.appendChild(t);
    setTimeout(() => { if (t.parentNode) t.remove(); }, 4000);
}

// =========================================================
// PEGA EL CÓDIGO DEL BUSCADOR JUSTO AQUÍ, AL FINAL DEL TODO
// =========================================================

let vistaAlbaranes = 'tarjetas';
let categoriaCatalogoActiva = 'todos';

function cambiarVistaAlbaranes(modo) {
    vistaAlbaranes = modo;
    document.querySelectorAll('.view-toggle-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === modo);
    });
    mostrarAlbaranes();
}
window.cambiarVistaAlbaranes = cambiarVistaAlbaranes;

function actualizarSeleccionFilaCatalogo(inputEl) {
    const tr = inputEl.closest('.catalogo-fila');
    if (tr) {
        const cant = parseInt(inputEl.value) || 0;
        tr.classList.toggle('fila-seleccionada', cant > 0);
    }
    let totalSeleccionados = 0;
    document.querySelectorAll('#catalogoTablaCuerpo .gen-qty').forEach(inp => {
        if ((parseInt(inp.value) || 0) > 0) totalSeleccionados++;
    });
    const badge = document.getElementById('count-catalogo-sel');
    if (badge) badge.textContent = totalSeleccionados;
    if (categoriaCatalogoActiva === 'seleccionados') filtrarCatalogo();
}
window.actualizarSeleccionFilaCatalogo = actualizarSeleccionFilaCatalogo;

function seleccionarCategoriaCatalogo(cat) {
    categoriaCatalogoActiva = cat;
    document.querySelectorAll('#catalogoFiltrosBar .catalogo-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === cat);
    });
    filtrarCatalogo();
}
window.seleccionarCategoriaCatalogo = seleccionarCategoriaCatalogo;

function filtrarCatalogo() {
    const termino = (document.getElementById('buscadorCatalogo')?.value || '').toLowerCase();
    const filas = document.querySelectorAll('#catalogoTablaCuerpo .catalogo-fila');
    const cabeceras = document.querySelectorAll('#catalogoTablaCuerpo .catalogo-cabecera');

    cabeceras.forEach(cab => {
        cab.style.display = (categoriaCatalogoActiva === 'todos' && !termino) ? '' : 'none';
    });

    filas.forEach(fila => {
        const codInput = fila.querySelector('.gen-cod');
        const descInput = fila.querySelector('.gen-desc');
        const qtyInput = fila.querySelector('.gen-qty');

        if (!codInput || !descInput) return;

        // Filas manuales añadidas a mano siempre visibles
        if (codInput.type === 'text' && descInput.type === 'text') {
            fila.style.display = '';
            return;
        }

        const cod = codInput.value.toLowerCase();
        const desc = descInput.value.toLowerCase();
        const cant = parseInt(qtyInput?.value) || 0;
        const catFila = fila.dataset.cat || 'ferreteria';

        const coincideTexto = !termino || cod.includes(termino) || desc.includes(termino);
        let coincideCat = true;
        if (categoriaCatalogoActiva === 'seleccionados') coincideCat = cant > 0;
        else if (categoriaCatalogoActiva !== 'todos') coincideCat = catFila === categoriaCatalogoActiva;

        fila.style.display = (coincideTexto && coincideCat) ? '' : 'none';
    });
}
window.filtrarCatalogo = filtrarCatalogo;

// Al abrir el modal, reseteamos buscador, categoría y contador de seleccionados
const originalAbrirModalGenerador = window.abrirModalNuevoAlbaranGenerador;
window.abrirModalNuevoAlbaranGenerador = function() {
    const buscador = document.getElementById('buscadorCatalogo');
    if (buscador) buscador.value = '';
    categoriaCatalogoActiva = 'todos';
    document.querySelectorAll('#catalogoFiltrosBar .catalogo-chip').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === 'todos');
    });
    const badge = document.getElementById('count-catalogo-sel');
    if (badge) badge.textContent = '0';
    originalAbrirModalGenerador();
};

// =========================================================
// FASE 3: DUPLICAR ALBARÁN, EXPEDIENTE DE OBRA Y ALERTAS
// =========================================================

// 1. DUPLICAR ALBARÁN EN 1 CLIC
function duplicarAlbaran(id) {
    const alb = albaranes.find(a => a.id === id);
    if (!alb) return;

    window.abrirModalNuevoAlbaranGenerador();

    // Rellenamos cabecera común (dejando ID Obra y CR listos para la nueva obra)
    const setVal = (elId, val) => { const el = document.getElementById(elId); if (el && val !== undefined && val !== null) el.value = val; };
    setVal('genEmpresa', alb.empresa || 'Elecnor');
    setVal('genContrata', alb.contrata || 'REDES CARRERAS S.L.');
    setVal('genIdEmpresa', alb.idEmpresa || '134º');
    setVal('genIdObra', '');
    setVal('genCR', '');
    setVal('genPoblacion', alb.poblacion || '');
    setVal('genFecha', new Date().toISOString().split('T')[0]);
    setVal('genEncargado', alb.jefeObra || '');
    setVal('genCuentaCargo', alb.cuentaCargo || '');
    setVal('genTipoInstalacion', alb.tipoInstalacion || 'FTTH');
    setVal('genObservaciones', `Duplicado de ${alb.id}`);

    // Recopilamos todos los materiales del albarán original
    const cantidadesPorDesc = new Map();
    const mats = materialesGenerales.filter(m => m.idAlbaranAsociado === id && (parseFloat(m.cantidad) || 0) > 0);
    const cabs = cables.filter(c => c.idAlbaranAsociado === id && (parseFloat(c.metros) || 0) > 0);
    const subs = subconductos.filter(s => s.idAlbaranAsociado === id && (parseFloat(s.metros) || 0) > 0);

    [...cabs, ...subs, ...mats].forEach(item => {
        const desc = String(item.descripcion || item.tipoCable || item.tipoSubconducto || '').trim().toLowerCase();
        const cant = parseInt(item.cantidad !== undefined ? item.cantidad : item.metros) || 0;
        if (!desc || cant <= 0) return;
        cantidadesPorDesc.set(desc, (cantidadesPorDesc.get(desc) || 0) + cant);
    });

    // Aplicamos las cantidades en la tabla del catálogo y resaltamos en verde
    document.querySelectorAll('#catalogoTablaCuerpo .catalogo-fila').forEach(tr => {
        const descInput = tr.querySelector('.gen-desc');
        const qtyInput = tr.querySelector('.gen-qty');
        if (!descInput || !qtyInput) return;
        const key = descInput.value.trim().toLowerCase();
        if (cantidadesPorDesc.has(key)) {
            qtyInput.value = cantidadesPorDesc.get(key);
            actualizarSeleccionFilaCatalogo(qtyInput);
        }
    });

    // Activamos la vista "Solo seleccionados" para revisar rápido lo que se ha copiado
    if (cantidadesPorDesc.size > 0) {
        seleccionarCategoriaCatalogo('seleccionados');
    }
    mostrarToast(`📋 Material copiado de ${alb.id}. Indica el nuevo ID de Obra y descarga.`);
}
window.duplicarAlbaran = duplicarAlbaran;

// 2. EXPEDIENTE COMPLETO DE OBRA
function normalizarClaveObraExpediente(obraRaw) {
    return String(obraRaw || '')
        .toUpperCase()
        .replace(/^\([^)]+\)\s*/, '')
        .replace(/_REPETIDO$/i, '')
        .trim();
}

function abrirExpedienteObra(idObraRaw) {
    const claveObra = normalizarClaveObraExpediente(idObraRaw);
    if (!claveObra) return;

    const modalPrevio = document.getElementById('modalExpedienteObra');
    if (modalPrevio) modalPrevio.remove();

    const coincide = (o) => {
        const k = normalizarClaveObraExpediente(o);
        return k !== '' && (k === claveObra || k.includes(claveObra) || claveObra.includes(k));
    };

    const albObra = albaranes.filter(a => coincide(a.idObra));
    const cabObra = cables.filter(c => coincide(c.idObra) && (parseFloat(c.metros) || 0) > 0);
    const subObra = subconductos.filter(s => coincide(s.idObra) && (parseFloat(s.metros) || 0) > 0);
    const matObra = materialesGenerales.filter(m => coincide(m.idObra) && (parseFloat(m.cantidad) || 0) > 0);
    const devObra = devoluciones.filter(d => coincide(d.idObra));

    const htmlAlbaranes = albObra.length > 0
        ? albObra.map(a => {
            const esFalt = a.materialFaltante && String(a.materialFaltante).trim() !== '';
            const est = a.estado === 'pendiente' ? 'Pendiente' : (esFalt ? 'Faltante' : 'Recibido');
            const cls = a.estado === 'pendiente' ? 'status-pendiente' : (esFalt ? 'status-faltante' : 'status-recibido');
            return `<div class="expediente-item">
                <div><strong class="albaran-id" style="font-size:13px;">${a.id}</strong> <span class="badge-empresa">${a.empresa}</span> <span style="color:var(--text-secondary);">(${new Date(a.fecha).toLocaleDateString()})</span></div>
                <span class="status-badge ${cls}">${est}</span>
            </div>`;
        }).join('')
        : `<p style="font-size:12.5px; color:var(--text-secondary);">Sin albaranes registrados.</p>`;

    const renderMovs = (arr, campoNombre, campoCant, unidad) => {
        if (arr.length === 0) return `<p style="font-size:12.5px; color:var(--text-secondary);">Sin movimientos registrados.</p>`;
        return arr.map(x => {
            const acc = x.accion === 'entrada' ? '📥 Recibido' : (x.accion === 'pendiente_recepcion' ? '⏳ En camino' : (x.accion === 'merma' ? '🗑️ Merma' : '🔧 Instalado'));
            const col = x.accion === 'entrada' ? 'var(--system-green)' : (x.accion === 'pendiente_recepcion' ? 'var(--system-blue)' : 'var(--system-red)');
            return `<div class="expediente-item">
                <div style="flex:1; min-width:180px;"><b>${x[campoNombre]}</b><br><span style="font-size:11px; color:var(--text-secondary);">${new Date(x.fecha).toLocaleDateString()} · ${x.empresa}</span></div>
                <div style="text-align:right;"><span style="font-weight:700; color:${col};">${acc}: ${x[campoCant]}${unidad}</span></div>
            </div>`;
        }).join('');
    };

    const htmlDevs = devObra.length > 0
        ? devObra.map(d => `<div class="expediente-item">
            <div><strong>${d.id}</strong> · ${d.bobinas.length} bobina(s)</div>
            <span style="color:var(--text-secondary);">${new Date(d.fechaEntrega).toLocaleDateString()}</span>
        </div>`).join('')
        : `<p style="font-size:12.5px; color:var(--text-secondary);">Sin devoluciones registradas.</p>`;

    const safeClavePdf = claveObra.replace(/'/g, "\\'");
    const modalHtml = `
    <div id="modalExpedienteObra" class="modal active">
        <div class="modal-content" style="max-width: 760px;">
            <div class="modal-header">
                <h2>📁 Expediente de Obra: ${claveObra}</h2>
                <button type="button" class="modal-close" onclick="document.getElementById('modalExpedienteObra').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="expediente-section">
                    <h4>📋 Albaranes (${albObra.length})</h4>
                    ${htmlAlbaranes}
                </div>
                <div class="expediente-section">
                    <h4>🔌 Cables (${cabObra.length})</h4>
                    ${renderMovs(cabObra, 'tipoCable', 'metros', 'm')}
                </div>
                <div class="expediente-section">
                    <h4>🛡️ Subconductos (${subObra.length})</h4>
                    ${renderMovs(subObra, 'tipoSubconducto', 'metros', 'm')}
                </div>
                <div class="expediente-section">
                    <h4>🛠️ Materiales (${matObra.length})</h4>
                    ${renderMovs(matObra, 'descripcion', 'cantidad', ' u')}
                </div>
                <div class="expediente-section" style="margin-bottom:0;">
                    <h4>↩️ Devoluciones (${devObra.length})</h4>
                    ${htmlDevs}
                </div>
                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="document.getElementById('modalExpedienteObra').remove()">Cerrar</button>
                    <button type="button" class="btn btn-primary" onclick="descargarExpedienteObraPDF('${safeClavePdf}')">⬇️ Descargar Resumen PDF</button>
                </div>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}
window.abrirExpedienteObra = abrirExpedienteObra;

// 3. CENTRO DE ALERTAS (STOCK NEGATIVO Y PENDIENTES > 7 DÍAS)
function obtenerAlertasSistema() {
    const hoy = new Date();
    const pendientesAntiguos = filtrarPorEmpresa(albaranes).filter(a => {
        if (a.estado !== 'pendiente' || !a.fecha) return false;
        const diffDias = Math.floor((hoy - new Date(a.fecha)) / (1000 * 60 * 60 * 24));
        return diffDias >= 7;
    }).map(a => ({
        id: a.id,
        obra: a.idObra,
        empresa: a.empresa,
        dias: Math.floor((hoy - new Date(a.fecha)) / (1000 * 60 * 60 * 24))
    }));

    const stockNegativo = [];
    const stCables = calcularStockPorTipo('cable');
    Object.keys(stCables).forEach(k => {
        if (stCables[k].disponible < 0) stockNegativo.push({ tipo: '🔌 Cable', nombre: k, disp: `${stCables[k].disponible.toFixed(1)}m` });
    });

    const stSubs = calcularStockPorTipo('subconducto');
    Object.keys(stSubs).forEach(k => {
        if (stSubs[k].disponible < 0) stockNegativo.push({ tipo: '🛡️ Subcond.', nombre: k, disp: `${stSubs[k].disponible.toFixed(1)}m` });
    });

    const fMat = filtrarPorEmpresa(materialesGenerales).filter(m => (parseFloat(m.cantidad) || 0) > 0);
    const agrMat = {};
    fMat.forEach(m => {
        const t = m.descripcion || 'Sin nombre';
        if (!agrMat[t]) agrMat[t] = 0;
        if (m.accion === 'entrada') agrMat[t] += parseFloat(m.cantidad) || 0;
        else if (m.accion === 'instalacion') agrMat[t] -= parseFloat(m.cantidad) || 0;
    });
    Object.keys(agrMat).forEach(k => {
        if (agrMat[k] < 0) stockNegativo.push({ tipo: '🛠️ Material', nombre: k, disp: `${agrMat[k].toFixed(1)} u` });
    });

    return { pendientesAntiguos, stockNegativo, total: pendientesAntiguos.length + stockNegativo.length };
}

function actualizarBadgeAlertas() {
    const dot = document.getElementById('count-alertas');
    if (!dot) return;
    const { total } = obtenerAlertasSistema();
    dot.textContent = total;
    dot.classList.toggle('visible', total > 0);
}
window.actualizarBadgeAlertas = actualizarBadgeAlertas;

function abrirModalAlertas() {
    const modalPrevio = document.getElementById('modalAlertasSistema');
    if (modalPrevio) modalPrevio.remove();

    const { pendientesAntiguos, stockNegativo, total } = obtenerAlertasSistema();

    const htmlPend = pendientesAntiguos.length > 0
        ? pendientesAntiguos.map(p => `<div class="expediente-item" style="cursor:pointer;" onclick="document.getElementById('modalAlertasSistema').remove(); irAElemento('albaran', '${p.id}');">
            <div><strong class="albaran-id">${p.id}</strong> · ${p.obra} <span class="badge-empresa">${p.empresa}</span></div>
            <span class="status-badge status-pendiente">Hace ${p.dias} días</span>
        </div>`).join('')
        : `<p style="font-size:12.5px; color:var(--system-green);">✅ No hay albaranes pendientes con más de 7 días.</p>`;

    const htmlStock = stockNegativo.length > 0
        ? stockNegativo.map(s => `<div class="expediente-item">
            <div><b>${s.tipo}:</b> ${s.nombre}</div>
            <span class="status-badge status-faltante">${s.disp}</span>
        </div>`).join('')
        : `<p style="font-size:12.5px; color:var(--system-green);">✅ Todo el stock está al día sin negativos.</p>`;

    const modalHtml = `
    <div id="modalAlertasSistema" class="modal active">
        <div class="modal-content" style="max-width: 660px;">
            <div class="modal-header">
                <h2>🔔 Centro de Alertas (${total})</h2>
                <button type="button" class="modal-close" onclick="document.getElementById('modalAlertasSistema').remove()">&times;</button>
            </div>
            <div class="modal-body">
                <div class="expediente-section">
                    <h4>⏳ Albaranes Pendientes (+7 días) (${pendientesAntiguos.length})</h4>
                    ${htmlPend}
                </div>
                <div class="expediente-section" style="margin-bottom:0;">
                    <h4>⚠️ Stock en Negativo (${stockNegativo.length})</h4>
                    ${htmlStock}
                </div>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}
window.abrirModalAlertas = abrirModalAlertas;
