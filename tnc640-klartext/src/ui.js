(function(){
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LS='tnc640:v1';
/* nástroje programu BOGIE_PODEST (valcové frézy/vrtáky; T13 zahlbovač sa v simulácii berie ako plochá fréza R12) */
const SEED_TOOLS=[{t:'22',name:'END_D20',r:'10',l:'100'},{t:'9',name:'CENTER_D16',r:'8',l:'60'},{t:'10',name:'DRILL_D17_5',r:'8.75',l:'120'},{t:'12',name:'TAP_M20',r:'10',l:'60'},{t:'13',name:'CSINK_D24_90',r:'12',a:'90',l:'60'}];
const SAMPLE_TOOLS=[{t:'1',name:'FREZA D12',r:'6',l:'75'},{t:'2',name:'FREZA D8',r:'4',l:'60'},{t:'3',name:'VRTAK 8.5',r:'4.25',l:'90'},{t:'4',name:'NAVRTAVAK 90',r:'5',a:'90',l:'70'},{t:'5',name:'ZAVITNIK M10',r:'5',l:'80'},{t:'6',name:'GULOVA FREZA D10',r:'5',r2:'5',l:'70'},{t:'99',name:'SONDA TS',r:'2',l:'100'}];
const EXAMPLES={BOGIE_PODEST23:{d:'podest 1150×530: kapsy 251/252, C-vybrania SL 14/20/22/24, prstence, vŕtanie, skosenie, závity M20',txt:`0 BEGIN PGM BOGIE_PODEST23 MM
1 BLK FORM 0.1 Z X-575 Y-525 Z-43
2 BLK FORM 0.2 X+575 Y+5 Z+2
3 ; REV 23: C-VYBRANIA CEZ SL CYKLY 14/20/22/24 (KOREKCIA PODLA TABULKY NASTROJOV)
4 ; REV 23: DOKONCENIE STIEN SUBEZNE (Q9=+1), 2 PRECHODY PO 23 MM, ZVYSOK 0.4 NA STENU
5 ; REV 23: RYCHLOPOSUV XY NAD POLOTOVAROM NA Z+10, OTVORY OPTIMALIZOVANE PORADIE
6 ; REV 23: CYKLUS 24 S PARAMETROM Q438 (SOFTVER 34059x-17); NA STARSOM SOFTVERI Q438 VYNECHAT
7 ; NASTROJE: T22 END_D20 (STREDOREZNA) / T9 CENTER_D16 / T10 DRILL_D17_5 / T12 TAP_M20 / T13 CSINK_D24_90
8 ; BOGIE PODEST S355J2H - X0 STRED, Y0 HORNA HRANA, Y = -Y Z VYKRESU, Z0 = HORNA PLOCHA DIELU, +2 PRIDAVOK
9 ; OVERIT: ROZTEC M20 R158 (D316) - V REV 22 KOMENTAR HOVORIL D300; HRANY USTI Y174.5-405.5 (P) / 174.5-385 (L)
10 ; OVERIT: DLZKA REZNEJ CASTI T22 MIN 46 MM; VOLNY PRIESTOR POD DOSKOU (Z-44 FREZA, Z-49 VRTAK, Z-45 ZAVITNIK)
11 TOOL CALL 22 Z S1900
12 L Z+150 R0 FMAX M3 M8
13 ; STREDOVA PLOCHA 180 x 238, R20, HLBKA 2 - CYKLUS 251
14 CYCL DEF 251 RECTANGULAR POCKET ~
    Q215=+0       ;MACHINING OPERATION ~
    Q218=+180     ;FIRST SIDE LENGTH ~
    Q219=+238     ;SECOND SIDE LENGTH ~
    Q220=+20      ;CORNER RADIUS ~
    Q368=+0.2     ;ALLOWANCE FOR SIDE ~
    Q224=+0       ;ANGLE OF ROTATION ~
    Q367=+0       ;POCKET POSITION ~
    Q207=+500     ;FEED RATE FOR MILLING ~
    Q351=+1       ;DIRECTION OF MILLING ~
    Q201=-2       ;DEPTH ~
    Q202=+2       ;PLUNGING DEPTH ~
    Q369=+0       ;ALLOWANCE FOR FLOOR ~
    Q206=+150     ;FEED RATE FOR PLUNGING ~
    Q338=+0       ;INFEED FOR FINISHING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q370=+1       ;TOOL PATH OVERLAP ~
    Q366=+0       ;PLUNGING STRATEGY ~
    Q385=+400     ;FEED RATE FOR FINISHING ~
    Q439=+0       ;FEED RATE REFERENCE
15 L X+0 Y-372.5 R0 FMAX M99
16 ; STREDOVY OTVOR D135 HLBKA 35 A D126 PRIECHODNY - CYKLUS 252
17 CYCL DEF 252 CIRCULAR POCKET ~
    Q215=+0       ;MACHINING OPERATION ~
    Q223=+135     ;CIRCLE DIAMETER ~
    Q368=+0.2     ;ALLOWANCE FOR SIDE ~
    Q207=+450     ;FEED RATE FOR MILLING ~
    Q351=+1       ;DIRECTION OF MILLING ~
    Q201=-37      ;DEPTH ~
    Q202=+6       ;PLUNGING DEPTH ~
    Q369=+0       ;ALLOWANCE FOR FLOOR ~
    Q206=+150     ;FEED RATE FOR PLUNGING ~
    Q338=+0       ;INFEED FOR FINISHING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q370=+1       ;TOOL PATH OVERLAP ~
    Q366=+0       ;PLUNGING STRATEGY ~
    Q385=+250     ;FEED RATE FOR FINISHING ~
    Q439=+0       ;FEED RATE REFERENCE
18 L X+0 Y-78 R0 FMAX M99
19 CYCL DEF 252 CIRCULAR POCKET ~
    Q215=+0       ;MACHINING OPERATION ~
    Q223=+126     ;CIRCLE DIAMETER ~
    Q368=+0.2     ;ALLOWANCE FOR SIDE ~
    Q207=+450     ;FEED RATE FOR MILLING ~
    Q351=+1       ;DIRECTION OF MILLING ~
    Q201=-46      ;DEPTH ~
    Q202=+6       ;PLUNGING DEPTH ~
    Q369=+0       ;ALLOWANCE FOR FLOOR ~
    Q206=+150     ;FEED RATE FOR PLUNGING ~
    Q338=+0       ;INFEED FOR FINISHING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q370=+1       ;TOOL PATH OVERLAP ~
    Q366=+0       ;PLUNGING STRATEGY ~
    Q385=+250     ;FEED RATE FOR FINISHING ~
    Q439=+0       ;FEED RATE REFERENCE
20 L X+0 Y-78 R0 FMAX M99
21 ; C-VYBRANIA R135: KONTURY LBL 1 (PRAVA) A LBL 2 (LAVA) - HRUBOVANIE CYKLUS 22
22 ; CYKLUS 22 ZANARA KOLMO (T22 MUSI BYT STREDOREZNA); KYVAVE ZANORENIE (Q19) LEN AK MA T22 V TOOL.T STLPEC ANGLE
23 CYCL DEF 14.0 CONTOUR GEOMETRY
24 CYCL DEF 14.1 CONTOUR LABEL1 /2
25 CYCL DEF 20 CONTOUR DATA ~
    Q1=-46        ;MILLING DEPTH ~
    Q2=+1         ;TOOL PATH OVERLAP ~
    Q3=+0.4       ;ALLOWANCE FOR SIDE ~
    Q4=+0         ;ALLOWANCE FOR FLOOR ~
    Q5=+2         ;SURFACE COORDINATE ~
    Q6=+3         ;SET-UP CLEARANCE ~
    Q7=+50        ;CLEARANCE HEIGHT ~
    Q8=+0         ;ROUNDING RADIUS ~
    Q9=+1         ;ROTATIONAL DIRECTION
26 CYCL DEF 22 ROUGH-OUT ~
    Q10=+10       ;PLUNGING DEPTH ~
    Q11=+150      ;FEED RATE FOR PLNGNG ~
    Q12=+600      ;FEED RATE F. ROUGHNG ~
    Q18=+0        ;COARSE ROUGHING TOOL ~
    Q19=+150      ;FEED RATE FOR RECIP. ~
    Q208=+99999   ;RETRACTION FEED RATE ~
    Q401=+100     ;FEED RATE FACTOR ~
    Q404=+0       ;FINE ROUGH STRATEGY
27 CYCL CALL
28 ; PRSTENEC R145/R158/R161 NA Z+1 A Z0 (SPOTFACE PRE M20) - OBE STRANY
29 L Z+10 R0 FMAX
30 L X+545 Y-290 R0 FMAX
31 L Z+5 FMAX
32 L Z+1 F150
33 CC X+400 Y-290
34 C X+255 Y-290 DR+ F300
35 C X+545 Y-290 DR+ F300
36 L Z+10 R0 FMAX
37 L X+558 Y-290 R0 FMAX
38 L Z+5 FMAX
39 L Z+1 F150
40 CC X+400 Y-290
41 C X+242 Y-290 DR+ F300
42 C X+558 Y-290 DR+ F300
43 L Z+10 R0 FMAX
44 L X+561 Y-290 R0 FMAX
45 L Z+5 FMAX
46 L Z+1 F150
47 CC X+400 Y-290
48 C X+239 Y-290 DR+ F300
49 C X+561 Y-290 DR+ F300
50 L Z+10 R0 FMAX
51 L X-545 Y-290 R0 FMAX
52 L Z+5 FMAX
53 L Z+1 F150
54 CC X-400 Y-290
55 C X-255 Y-290 DR+ F300
56 C X-545 Y-290 DR+ F300
57 L Z+10 R0 FMAX
58 L X-558 Y-290 R0 FMAX
59 L Z+5 FMAX
60 L Z+1 F150
61 CC X-400 Y-290
62 C X-242 Y-290 DR+ F300
63 C X-558 Y-290 DR+ F300
64 L Z+10 R0 FMAX
65 L X-561 Y-290 R0 FMAX
66 L Z+5 FMAX
67 L Z+1 F150
68 CC X-400 Y-290
69 C X-239 Y-290 DR+ F300
70 C X-561 Y-290 DR+ F300
71 L Z+10 R0 FMAX
72 L X+545 Y-290 R0 FMAX
73 L Z+5 FMAX
74 L Z+0 F150
75 CC X+400 Y-290
76 C X+255 Y-290 DR+ F300
77 C X+545 Y-290 DR+ F300
78 L Z+10 R0 FMAX
79 L X+558 Y-290 R0 FMAX
80 L Z+5 FMAX
81 L Z+0 F150
82 CC X+400 Y-290
83 C X+242 Y-290 DR+ F300
84 C X+558 Y-290 DR+ F300
85 L Z+10 R0 FMAX
86 L X+561 Y-290 R0 FMAX
87 L Z+5 FMAX
88 L Z+0 F150
89 CC X+400 Y-290
90 C X+239 Y-290 DR+ F300
91 C X+561 Y-290 DR+ F300
92 L Z+10 R0 FMAX
93 L X-545 Y-290 R0 FMAX
94 L Z+5 FMAX
95 L Z+0 F150
96 CC X-400 Y-290
97 C X-255 Y-290 DR+ F300
98 C X-545 Y-290 DR+ F300
99 L Z+10 R0 FMAX
100 L X-558 Y-290 R0 FMAX
101 L Z+5 FMAX
102 L Z+0 F150
103 CC X-400 Y-290
104 C X-242 Y-290 DR+ F300
105 C X-558 Y-290 DR+ F300
106 L Z+10 R0 FMAX
107 L X-561 Y-290 R0 FMAX
108 L Z+5 FMAX
109 L Z+0 F150
110 CC X-400 Y-290
111 C X-239 Y-290 DR+ F300
112 C X-561 Y-290 DR+ F300
113 L Z+10 R0 FMAX
114 ; DOKONCENIE STIEN R135 CYKLUS 24 (SUBEZNE, 2 PRECHODY PO 23 MM)
115 CYCL DEF 24 SIDE FINISHING ~
    Q9=+1         ;ROTATIONAL DIRECTION ~
    Q10=+23       ;PLUNGING DEPTH ~
    Q11=+100      ;FEED RATE FOR PLNGNG ~
    Q12=+250      ;FEED RATE F. ROUGHNG ~
    Q14=+0        ;ALLOWANCE FOR SIDE ~
    Q438=-1       ;ROUGH-OUT TOOL
116 CYCL CALL
117 L Z+150 R0 FMAX
118 M9
119 TOOL CALL 9 Z S800
120 L Z+150 R0 FMAX M3 M8
121 ; CENTROVANIE CYKLOM 200 (HLBKA -3 OD Z0)
122 CYCL DEF 200 DRILLING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q201=-5       ;DEPTH ~
    Q206=+100     ;FEED RATE FOR PLNGNG ~
    Q202=+5       ;PLUNGING DEPTH ~
    Q210=+0       ;DWELL TIME AT TOP ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q211=+0       ;DWELL TIME AT DEPTH ~
    Q395=+0       ;DEPTH REFERENCE
123 L X+448.825 Y-139.733 R0 FMAX M99
124 L X+242 Y-290 R0 FMAX M99
125 L X+448.825 Y-440.267 R0 FMAX M99
126 L X+50 Y-463.5 R0 FMAX M99
127 L X-50 Y-463.5 R0 FMAX M99
128 L X-50 Y-293.5 R0 FMAX M99
129 L X+50 Y-293.5 R0 FMAX M99
130 L X-242 Y-290 R0 FMAX M99
131 L X-448.825 Y-139.733 R0 FMAX M99
132 L X-448.825 Y-440.267 R0 FMAX M99
133 M9
134 TOOL CALL 10 Z S450
135 L Z+150 R0 FMAX M3 M8
136 ; VRTANIE PRIECHODNE CYKLOM 200 (HROT DO Z-49, PRISUV 8)
137 CYCL DEF 200 DRILLING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q201=-51      ;DEPTH ~
    Q206=+80      ;FEED RATE FOR PLNGNG ~
    Q202=+8       ;PLUNGING DEPTH ~
    Q210=+0       ;DWELL TIME AT TOP ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q211=+0       ;DWELL TIME AT DEPTH ~
    Q395=+0       ;DEPTH REFERENCE
138 L X+448.825 Y-139.733 R0 FMAX M99
139 L X+242 Y-290 R0 FMAX M99
140 L X+448.825 Y-440.267 R0 FMAX M99
141 L X+50 Y-463.5 R0 FMAX M99
142 L X-50 Y-463.5 R0 FMAX M99
143 L X-50 Y-293.5 R0 FMAX M99
144 L X+50 Y-293.5 R0 FMAX M99
145 L X-242 Y-290 R0 FMAX M99
146 L X-448.825 Y-139.733 R0 FMAX M99
147 L X-448.825 Y-440.267 R0 FMAX M99
148 M9
149 TOOL CALL 13 Z S800
150 L Z+150 R0 FMAX M3 M8
151 ; SKOSENIE HRAN C (T13): RADIUS DRAHY STREDU 132, HROT Z-6, SUBEZNE DR+ (STENA MATERIAL VONKU)
152 L X+587 Y-177.5 R0 FMAX
153 L Z+5 FMAX
154 L Z-6 F100
155 L X+469.0489 F250
156 CC X+400 Y-290
157 C X+469.0489 Y-402.5 DR+ F250
158 L X+587 F250
159 L Z+10 FMAX
160 L X-587 Y-382 R0 FMAX
161 L Z+5 FMAX
162 L Z-6 F100
163 L X-494.6573 F250
164 CC X-400 Y-290
165 C X-469.0489 Y-177.5 DR+ F250
166 L X-587 F250
167 L Z+10 FMAX
168 ; SKOSENIE DIER (T13, HROT Z-11 = CCA 2.25 x 45 OD DIERY D17.5, 1 MM OD ZAVITU M20) - CYKLUS 200
169 CYCL DEF 200 DRILLING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q201=-13      ;DEPTH ~
    Q206=+100     ;FEED RATE FOR PLNGNG ~
    Q202=+13      ;PLUNGING DEPTH ~
    Q210=+0       ;DWELL TIME AT TOP ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+50      ;2ND SET-UP CLEARANCE ~
    Q211=+0       ;DWELL TIME AT DEPTH ~
    Q395=+0       ;DEPTH REFERENCE
170 L X+448.825 Y-139.733 R0 FMAX M99
171 L X+242 Y-290 R0 FMAX M99
172 L X+448.825 Y-440.267 R0 FMAX M99
173 L X+50 Y-463.5 R0 FMAX M99
174 L X-50 Y-463.5 R0 FMAX M99
175 L X-50 Y-293.5 R0 FMAX M99
176 L X+50 Y-293.5 R0 FMAX M99
177 L X-242 Y-290 R0 FMAX M99
178 L X-448.825 Y-139.733 R0 FMAX M99
179 L X-448.825 Y-440.267 R0 FMAX M99
180 M9
181 TOOL CALL 12 Z S160
182 L Z+150 R0 FMAX M3 M8
183 ; M20 - PEVNE ZAVITOVANIE CYKLOM 207 (S160 x P2.5 = F400); OVERIT DLZKU SKOSENIA ZAVITNIKA
184 CYCL DEF 207 RIGID TAPPING ~
    Q200=+3       ;SET-UP CLEARANCE ~
    Q201=-47      ;DEPTH OF THREAD ~
    Q239=+2.5     ;THREAD PITCH ~
    Q203=+2       ;SURFACE COORDINATE ~
    Q204=+10      ;2ND SET-UP CLEARANCE
185 L X+448.825 Y-139.733 R0 FMAX M99
186 L X+242 Y-290 R0 FMAX M99
187 L X+448.825 Y-440.267 R0 FMAX M99
188 L X+50 Y-463.5 R0 FMAX M99
189 L X-50 Y-463.5 R0 FMAX M99
190 L X-50 Y-293.5 R0 FMAX M99
191 L X+50 Y-293.5 R0 FMAX M99
192 L X-242 Y-290 R0 FMAX M99
193 L X-448.825 Y-139.733 R0 FMAX M99
194 L X-448.825 Y-440.267 R0 FMAX M99
195 L Z+200 R0 FMAX M5 M9 M30
196 ; KONTURA PRAVEHO C (LBL 1) - VYBRANIE PROTI HODINAM, RL
197 LBL 1
198 L X+600 Y-174.5 RL
199 L X+469.891 Y-174.5
200 CC X+400 Y-290
201 C X+469.891 Y-405.5 DR+
202 L X+600 Y-405.5
203 L X+600 Y-174.5
204 LBL 0
205 ; KONTURA LAVEHO C (LBL 2)
206 LBL 2
207 L X-600 Y-385 RL
208 L X-495.9166 Y-385
209 CC X-400 Y-290
210 C X-469.891 Y-174.5 DR+
211 L X-600 Y-174.5
212 L X-600 Y-385
213 LBL 0
214 END PGM BOGIE_PODEST23 MM`},DOSKA:{d:'snímanie, čelo, kontúra RL, kapsa, vŕtanie, závity, guľová fréza',txt:`BEGIN PGM DOSKA MM
BLK FORM 0.1 Z X+0 Y+0 Z-30
BLK FORM 0.2 X+120 Y+80 Z+0
; --- 1. snimanie hrany ---
TOOL CALL 99 Z
L Z+100 R0 FMAX
TCH PROBE 1410 PROBING ON EDGE ~
  Q1100=+20 ;1ST POINT REF AXIS ~
  Q1101=+0 ;1ST POINT MINOR AXIS ~
  Q1102=-5 ;1ST POINT TOOL AXIS ~
  Q1103=+100 ;2ND POINT REF AXIS ~
  Q1104=+0 ;2ND POINT MINOR AXIS ~
  Q1105=-5 ;2ND POINT TOOL AXIS ~
  Q372=+2 ;PROBING DIRECTION ~
  Q320=+2 ;SET-UP CLEARANCE ~
  Q260=+30 ;CLEARANCE HEIGHT ~
  Q1125=+1 ;CLEAR. HEIGHT MODE ~
  Q309=+0 ;ERROR REACTION ~
  Q1126=+0 ;ALIGN ROTARY AXIS ~
  Q1120=+0 ;TRANSER POSITION ~
  Q1121=+0 ;CONFIRM ROTATION
; --- 2. frezovanie celnej plochy ---
TOOL CALL 1 Z S4000 F800
L Z+100 R0 FMAX M3
CYCL DEF 233 FACE MILLING ~
  Q215=+0 ;MACHINING OPERATION ~
  Q389=+2 ;MILLING STRATEGY ~
  Q350=+1 ;MILLING DIRECTION ~
  Q218=+120 ;FIRST SIDE LENGTH ~
  Q219=+80 ;2ND SIDE LENGTH ~
  Q227=+0 ;STARTNG PNT 3RD AXIS ~
  Q386=-1 ;END POINT 3RD AXIS ~
  Q369=+0 ;ALLOWANCE FOR FLOOR ~
  Q202=+2 ;MAX. PLUNGING DEPTH ~
  Q370=+1.2 ;TOOL PATH OVERLAP ~
  Q207=+800 ;FEED RATE MILLING ~
  Q385=+800 ;FINISHING FEED RATE ~
  Q253=+2000 ;F PRE-POSITIONING ~
  Q357=+2 ;CLEARANCE TO SIDE ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q347=+0 ;1ST LIMIT ~
  Q348=+0 ;2ND LIMIT ~
  Q349=+0 ;3RD LIMIT ~
  Q220=+0 ;CORNER RADIUS ~
  Q368=+0 ;ALLOWANCE FOR SIDE ~
  Q338=+0 ;INFEED FOR FINISHING ~
  Q367=+0 ;SURFACE POSITION
L X+0 Y+0 R0 FMAX
CYCL CALL
; --- 3. vonkajsia kontura ostrova (RL) ---
L X-20 Y+40 R0 FMAX
L Z-7 R0 FMAX
APPR LCT X+10 Y+40 R10 RL F300
L Y+70
RND R8
L X+110
RND R8
L Y+10
RND R8
L X+10
RND R8
L Y+40
DEP LCT X-20 Y+40 R10 F1000
L Z+50 R0 FMAX
; --- 4. pravouhla kapsa ---
TOOL CALL 2 Z S5000 F600
L Z+100 R0 FMAX M3
CYCL DEF 251 RECTANGULAR POCKET ~
  Q215=+0 ;MACHINING OPERATION ~
  Q218=+40 ;FIRST SIDE LENGTH ~
  Q219=+24 ;2ND SIDE LENGTH ~
  Q220=+4 ;CORNER RADIUS ~
  Q368=+0.2 ;ALLOWANCE FOR SIDE ~
  Q224=+0 ;ANGLE OF ROTATION ~
  Q367=+0 ;POCKET POSITION ~
  Q207=+600 ;FEED RATE MILLING ~
  Q351=+1 ;CLIMB OR UP-CUT ~
  Q201=-8 ;DEPTH ~
  Q202=+3 ;PLUNGING DEPTH ~
  Q369=+0.1 ;ALLOWANCE FOR FLOOR ~
  Q206=+150 ;FEED RATE FOR PLNGNG ~
  Q338=+0 ;INFEED FOR FINISHING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q203=-1 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q370=+1 ;TOOL PATH OVERLAP ~
  Q366=+1 ;PLUNGE ~
  Q385=+500 ;FINISHING FEED RATE ~
  Q439=+0 ;FEED RATE REFERENCE
L X+60 Y+40 R0 FMAX M99
; --- 5. navrtanie a vrtanie ---
PATTERN DEF ~
  POS1 (X+20 Y+20 Z-1) ~
  POS2 (X+100 Y+20 Z-1) ~
  POS3 (X+100 Y+60 Z-1) ~
  POS4 (X+20 Y+60 Z-1)
TOOL CALL 4 Z S2000 F150
L Z+100 R0 FMAX M3
CYCL DEF 240 CENTERING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q343=+1 ;SELECT DIA./DEPTH ~
  Q201=-2 ;DEPTH ~
  Q344=-9 ;DIAMETER ~
  Q206=+150 ;FEED RATE FOR PLNGNG ~
  Q211=+0 ;DWELL TIME AT DEPTH ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q342=+0 ;ROUGHING DIAMETER ~
  Q253=+750 ;F PRE-POSITIONING
CYCL CALL PAT FMAX
TOOL CALL 3 Z S1800 F200
L Z+100 R0 FMAX M3
CYCL DEF 200 DRILLING ~
  Q200=+2 ;SET-UP CLEARANCE ~
  Q201=-18 ;DEPTH ~
  Q206=+200 ;FEED RATE FOR PLNGNG ~
  Q202=+6 ;PLUNGING DEPTH ~
  Q210=+0 ;DWELL TIME AT TOP ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE ~
  Q211=+0 ;DWELL TIME AT DEPTH ~
  Q395=+0 ;DEPTH REFERENCE
CYCL CALL PAT FMAX
; --- 6. zavity M10 ---
TOOL CALL 5 Z S300
L Z+100 R0 FMAX M3
CYCL DEF 207 RIGID TAPPING ~
  Q200=+4 ;SET-UP CLEARANCE ~
  Q201=-14 ;DEPTH OF THREAD ~
  Q239=+1.5 ;THREAD PITCH ~
  Q203=+0 ;SURFACE COORDINATE ~
  Q204=+50 ;2ND SET-UP CLEARANCE
CYCL CALL PAT FMAX
; --- 7. drazka gulovou frezou ---
TOOL CALL 6 Z S6000 F500
L Z+50 R0 FMAX M3
L X+35 Y+15 R0 FMAX
L Z+2 FMAX
L Z-3 F100
L X+85 F500
CC X+85 Y+40
C X+85 Y+65 DR+
L X+35
L Z+50 R0 FMAX M30
END PGM DOSKA MM`},Deska_zebra:{d:'program zo stroja (český dialóg): 2 kusy cez posun 7 a LBL, čelo 232, ostrov SL 14/20/22/23/24, rebrá D6',tools:[{t:'15',name:'FREZA D30',r:'15',l:'80'},{t:'3',name:'FREZA D6',r:'3',l:'50'}],txt:`0 BEGIN PGM Deska_zebra MM
1 ;BLK na dva kusy
2 BLK FORM 0.1 Z X+0 Y+0 Z-45
3 BLK FORM 0.2 X+550 Y+250 Z+1
4 * - Celo - D30 SK,mat AL
5 TOOL CALL 15 Z S5308 F1911
6 M13
7 ; posunutie pre 1.kus (nemusi to tu byt)
8 CYCL DEF 7.0 NULOVY BOD
9 CYCL DEF 7.1 X+0
10 CYCL DEF 7.2 Y+0
11 CYCL DEF 7.3 Z+0
12 LBL 50 ; zaciatok LBL pre 1. operaciu
13 L Z+50 R0 FMAX
14 CYCL DEF 232 CELNI FREZOVANI ~
Q389=+2    ;STRATEGIE ~
Q225=+0    ;STARTBOD V 1.OSE ~
Q226=+250 ;STARTBOD V 2.OSE ~
Q227=+1    ;STARTBOD V 3.OSE ~
Q386=+0    ;KONCOVY BOD 3. OSY ~
Q218=+250 ;1. DELKA STRANY ~
Q219=-250 ;2. DELKA STRANY ~
Q202=+1    ;MAX. HLOUBKA PRISUVU ~
Q369=+0    ;PRIDAVEK PRO DNO ~
Q370=+1    ;MAX. PREKRYTI ~
Q207= AUTO ;FREZOVACI POSUV ~
Q385= AUTO ;POSUV NA CISTO ~
Q253=+750 ;F NAPOLOHOVANI ~
Q200=+2    ;BEZPECNOSTNI VZDAL. ~
Q357=+2    ;BOCNI BEZP.VZDAL. ~
Q204=+50   ;2. BEZPEC.VZDALENOST
15 M99
16 * - hrubovani-kapsa-ostrov,D30 SK
17 CYCL DEF 14.0 OBRYS
18 CYCL DEF 14.1 LBL OBRYSU1 /2
19 CYCL DEF 20 DATA OBRYSU ~
Q1=-15   ;HLOUBKA FREZOVANI ~
Q2=+1    ;PREKRYTI DRAHY NAST. ~
Q3=+0.5 ;PRIDAVEK PRO STRANU ~
Q4=+0.5 ;PRIDAVEK PRO DNO ~
Q5=+0    ;SOURADNICE POVRCHU ~
Q6=+2    ;BEZPECNOSTNI VZDAL. ~
Q7=+50   ;BEZPECNA VYSKA ~
Q8=+0    ;RADIUS ZAOBLENI ~
Q9=+1    ;SMYSL OTACENI
20 CYCL DEF 22 VYHRUBOVANI ~
Q10=-3    ;HLOUBKA PRISUVU ~
Q11=+150 ;POSUV NA HLOUBKU ~
    Q12= AUTO ;POSUV PRO FREZOVANI ~
Q18=+0    ;PREDHRUBOVACI NASTR. ~
Q19=+300 ;POSUV PENDLOVANI ~
Q208=+2000 ;POSUV NAVRATU ~
Q401=+100 ;FAKTOR POSUVU ~
Q404=+0    ;ZPUSOB ZACISTENI
21 M99
22 LBL 0 ; koniec LBL pre 1.operaciu
23 ; posunutie na druhy kus
24 CYCL DEF 7.0 NULOVY BOD
25 CYCL DEF 7.1 X+300
26 CYCL DEF 7.2 Y+0
27 CYCL DEF 7.3 Z+0
28 CALL LBL 50 ; vyvolanie 1.operacie
29 M5 M9
30 * - na cisto - D30 TK,
31 TOOL CALL 15 Z S5308 F1274
32 M13
33 LBL 51 ; zaciatok LBL pre 2.operaciu
34 ; opracuje 2.kus , kedze posunutie ostalo z 2.kusa
35 CYCL DEF 14.0 OBRYS
36 CYCL DEF 14.1 LBL OBRYSU1 /2
37 CYCL DEF 24 DOKONCOVANI STEN ~
Q9=+1    ;SMYSL OTACENI ~
Q10=-15   ;HLOUBKA PRISUVU ~
Q11=+150 ;POSUV NA HLOUBKU ~
Q12= AUTO ;POSUV PRO FREZOVANI ~
Q14=+0    ;PRIDAVEK PRO STRANU
38 M99
39 CYCL DEF 23 DOKONCOVAT DNO ~
Q11=+150 ;POSUV NA HLOUBKU ~
Q12= AUTO ;POSUV PRO FREZOVANI ~
Q208=+2000 ;POSUV NAVRATU
40 M99
41 LBL 0 ; koniec LBL pre 2.operaciu
42 ;posunutie na 1.kus
43 CYCL DEF 7.0 NULOVY BOD
44 CYCL DEF 7.1 X+0
45 CYCL DEF 7.2 Y+0
46 CYCL DEF 7.3 Z+0
47 CALL LBL 51 ; vyvolanie 2.operacie na 1.kuse
48 M5 M9
49 * - hrubovani zebra,D6 TK
50 TOOL CALL 3 Z S8493 F1019
51 LBL 52 ; zaciatok LBL pre 3.operaciu na 1.kuse
52 M13
53 CYCL DEF 14.0 OBRYS
54 CYCL DEF 14.1 LBL OBRYSU3 /3 /4 /5 /6
55 CYCL DEF 20 DATA OBRYSU ~
Q1=-15   ;HLOUBKA FREZOVANI ~
Q2=+1    ;PREKRYTI DRAHY NAST. ~
Q3=+0.3 ;PRIDAVEK PRO STRANU ~
Q4=+0.3 ;PRIDAVEK PRO DNO ~
Q5=+0    ;SOURADNICE POVRCHU ~
Q6=+2    ;BEZPECNOSTNI VZDAL. ~
Q7=+50   ;BEZPECNA VYSKA ~
Q8=+0    ;RADIUS ZAOBLENI ~
Q9=+1    ;SMYSL OTACENI
56 CYCL DEF 22 VYHRUBOVANI ~
Q10=-3    ;HLOUBKA PRISUVU ~
Q11=+150 ;POSUV NA HLOUBKU ~
Q12= AUTO ;POSUV PRO FREZOVANI ~
Q18=+0    ;PREDHRUBOVACI NASTR. ~
Q19=+300 ;POSUV PENDLOVANI ~
Q208=+2000 ;POSUV NAVRATU ~
Q401=+100 ;FAKTOR POSUVU ~
Q404=+0    ;ZPUSOB ZACISTENI
57 M99
58 L Z+50 R0 FMAX
59 LBL 0 ; koniec LBL pre 3.operaciu na 1.kuse
60 ; posunutie na 2.kus
61 CYCL DEF 7.0 NULOVY BOD
62 CYCL DEF 7.1 X+300
63 CYCL DEF 7.2 Y+0
64 CYCL DEF 7.3 Z+0
65 CALL LBL 52 ; vyvolanie LBL pre 3.operaciu na 2.kuse
66 ; zrusenie (posunutie) NB na zaklad (1.kus)
67 CYCL DEF 7.0 NULOVY BOD
68 CYCL DEF 7.1 X+0
69 CYCL DEF 7.2 Y+0
70 CYCL DEF 7.3 Z+0
71 ;
72 ;
73 ;
74 L Z+200 R0 FMAX
75 L X+0 Y+0 R0 FMAX M91
76 M2 ; koniec PGM
77 ;
78 ;
79 ;
80 ; LBL-y pre SL-cykly
81 LBL 1
82 L X-10 Y-10 RL
83 L X+260
84 L Y+260
85 L X-10
86 L Y-10
87 LBL 0
88 LBL 2
89 L X+50 Y+60 RL
90 L Y+180
91 RND R5
92 L X+220
93 L Y+60
94 L X+50
95 LBL 0
96 LBL 3
97 L X+60 Y+55 RL
98 L X+70
99 L Y+160
100 RND R5
101 L X+225
102 L Y+170
103 L X+60
104 RND R5
105 L Y+55
106 LBL 0
107 LBL 4
108 L X+80 Y+55 RL
109 L X+90
110 L Y+140
111 RND R5
112 L X+225
113 L Y+150
114 L X+80
115 RND R5
116 L Y+55
117 LBL 0
118 LBL 5
119 L X+100 Y+55 RL
120 L X+110
121 L Y+120
122 RND R5
123 L X+225
124 L Y+130
125 L X+100
126 RND R5
127 L Y+55
128 LBL 0
129 LBL 6
130 L X+120 Y+55 RL
131 L X+130
132 L Y+100
133 RND R5
134 L X+225
135 L Y+110
136 L X+120
137 RND R5
138 L Y+55
139 LBL 0
140 END PGM Deska_zebra MM`},FK_2:{d:'program zo stroja: voľné programovanie kontúr FK (FL/FC/FSELECT), 4 diery 221, drážky 253, zrazenie hrán',tools:[{t:'31',name:'FREZA D20',r:'10',l:'90'},{t:'16',name:'VRTAK D8',r:'4',a:'118',l:'90'},{t:'12',name:'FREZA D6',r:'3',l:'60'},{t:'8',name:'NAVRTAVAK D10 90 (R1.5 pre zrazenie)',r:'1.5',a:'90',l:'70'}],txt:`0  BEGIN PGM FK_2 MM
1  BLK FORM 0.1 Z  X-50  Y-35  Z-10
2  BLK FORM 0.2  X+50  Y+35  Z+0
3  * - fr-20
4  TOOL CALL 31 Z S2400 F550
5  M13
6  FN 0: Q1 =-5 ; hlbka frezovania
7  LBL 3 ; podprogram kontury
8  L  X-70  Y+30  Z+50 R0 FMAX
9  L  Z+Q1 R0 FMAX
10 APPR LCT  X-40  Y+20 R5 RL F AUTO
11 FL  AN+7.5  X+0
12 FL  X+40  Y+20
13 FL  Y-20
14 FL  X+35  Y-27.5  AN-104.5
15 FC DR+ R100  X-35  CCX+0
16 FSELECT3
17 FL  AN+104.5  Y-20
18 FL  X-40  Y+20
19 DEP LCT  X-90  Y+30 R5
20 LBL 0
21 L  Z+50 R0 FMAX M9
22 * - vr-8
23 TOOL CALL 16 Z S2000 F350
24 M13
25 CYCL DEF 200 VRTANI ~
    Q200=+2    ;BEZPECNOSTNI VZDAL. ~
    Q201=-13   ;HLOUBKA ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q202=+13   ;HLOUBKA PRISUVU ~
    Q210=+0    ;CAS.PRODLEVA NAHORE ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q211=+0    ;CAS. PRODLEVA DOLE
26 CALL LBL 1
27 M9
28 * - fr-6
29 TOOL CALL 12 Z S5000 F500
30 M13
31 CYCL DEF 253 FREZOVANI DRAZKY ~
    Q215=+0    ;ZPUSOB FREZOVANI ~
    Q218=+24   ;DELKA DRAZKY ~
    Q219=+8    ;SIRKA DRAZKY ~
    Q368=+0.1  ;PRIDAVEK PRO STRANU ~
    Q374=+90   ;UHEL NATOCENI ~
    Q367=+2    ;POLOHA DRAZKY ~
    Q207= AUTO ;FREZOVACI POSUV ~
    Q351=+1    ;ZPUSOB FREZOVANI ~
    Q201=-5    ;HLOUBKA ~
    Q202=+2.5  ;HLOUBKA PRISUVU ~
    Q369=+0.1  ;PRIDAVEK PRO DNO ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q338=+5    ;PRISUV NA CISTO ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q366=+2    ;PONOROVAT ~
    Q385= AUTO ;POSUV NA CISTO
32 CALL LBL 2
33 M9
34 * - navr D10x90stup.
35 TOOL CALL 8 Z S5000 F1000
36 M13
37 CYCL DEF 200 VRTANI ~
    Q200=+2    ;BEZPECNOSTNI VZDAL. ~
    Q201=-4    ;HLOUBKA ~
    Q206=+300  ;POSUV NA HLOUBKU ~
    Q202=+5    ;HLOUBKA PRISUVU ~
    Q210=+0    ;CAS.PRODLEVA NAHORE ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q211=+0    ;CAS. PRODLEVA DOLE
38 CALL LBL 1
39 CYCL DEF 253 FREZOVANI DRAZKY ~
    Q215=+2    ;ZPUSOB FREZOVANI ~
    Q218=+24   ;DELKA DRAZKY ~
    Q219=+8    ;SIRKA DRAZKY ~
    Q368=+0.2  ;PRIDAVEK PRO STRANU ~
    Q374=+90   ;UHEL NATOCENI ~
    Q367=+2    ;POLOHA DRAZKY ~
    Q207= AUTO ;FREZOVACI POSUV ~
    Q351=+1    ;ZPUSOB FREZOVANI ~
    Q201=-1.8  ;HLOUBKA ~
    Q202=+5    ;HLOUBKA PRISUVU ~
    Q369=+0    ;PRIDAVEK PRO DNO ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q338=+5    ;PRISUV NA CISTO ~
    Q200=+2    ;BEZPECNOSTNI VZDAL. ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q366=+0    ;PONOROVAT ~
    Q385= AUTO ;POSUV NA CISTO
40 CALL LBL 2
41 FN 0: Q1 =-1.8
42 CALL LBL 3
43 L  Z+50 R0 FMAX M9
44 L  X+0  Y+0  Z+0 R0 FMAX M91
45 M2
46 * - koniec
47 LBL 1 ; podprogram 4xD8
48 CYCL DEF 221 RASTR V RADE ~
    Q225=-15   ;STARTBOD V 1.OSE ~
    Q226=-15   ;STARTBOD V 2.OSE ~
    Q237=+30   ;ROZTEC V 1. OSE ~
    Q238=+30   ;ROZTEC V 2. OSE ~
    Q242=+2    ;POCET SLOUPKU ~
    Q243=+2    ;POCET RADEK ~
    Q224=+0    ;UHEL NATOCENI ~
    Q200=+2    ;BEZPECNOSTNI VZDAL. ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q301=+1    ;NAJET BEZPEC.VYSKU
49 LBL 0
50 LBL 2 ; podprogram 2xdrazka S8
51 CYCL DEF 221 RASTR V RADE ~
    Q225=-30   ;STARTBOD V 1.OSE ~
    Q226=-4    ;STARTBOD V 2.OSE ~
    Q237=+60   ;ROZTEC V 1. OSE ~
    Q238=+0    ;ROZTEC V 2. OSE ~
    Q242=+2    ;POCET SLOUPKU ~
    Q243=+0    ;POCET RADEK ~
    Q224=+0    ;UHEL NATOCENI ~
    Q200=+2    ;BEZPECNOSTNI VZDAL. ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q301=+1    ;NAJET BEZPEC.VYSKU
52 LBL 0
53 END PGM FK_2 MM`},'4b':{d:'program zo stroja: štvorec 160 s RND a kruh Ø140 po vrstvách (LBL REP, APPR/DEP LCT), kapsa 252, kríž drážok 253 (FN 0: Q374), vŕtanie 200 cez 221 a M89, kapsy 251',tools:[{t:'41',name:'FREZA D50',r:'25',l:'90'},{t:'31',name:'FREZA D20',r:'10',l:'90'},{t:'23',name:'VRTAK D12 HM',r:'6',a:'140',l:'100'},{t:'10',name:'FREZA D5',r:'2.5',l:'60'}],txt:`0  BEGIN PGM 4b MM 
1  * - material ST-37 , 11523
2  BLK FORM 0.1 Z  X-100  Y-100  Z-50
3  BLK FORM 0.2  X+100  Y+100  Z+0
4  * - fr-50-pl
5  TOOL CALL 41 Z S1500 F500
6  M13
7  L  X-110  Y-130  Z+50 R0 FMAX
8  L  Z+0 R0 FMAX
9  LBL 1
10 L IZ-5 R0 FMAX
11 L  X-80 RL F AUTO
12 L  Y+80
13 RND R10
14 L  X+80
15 RND R10
16 L  Y-80
17 RND R10
18 L  X-80
19 RND R10
20 L  Y-70
21 DEP LCT  X-130  Y-110 R5
22 CALL LBL 1 REP7
23 LBL 0
24 L  Z+50 R0 FMAX
25 L  X-110  Y+0 R0 FMAX
26 L  Z+0 R0 FMAX
27 LBL 2
28 L IZ-5 R0 FMAX
29 CC  X+0  Y+0
30 APPR LCT  X-70  Y+0 R5 RL F AUTO
31 C  X-70 DR-
32 DEP LCT  X-110  Y+0 R5
33 CALL LBL 2 REP3
34 LBL 0
35 L  Z+50 R0 FMAX M9
36 * - fr-20-pl
37 TOOL CALL 31 Z S4000 F1000
38 M13
39 CYCL DEF 252 KRUHOVA KAPSA ~
    Q215=+1    ;ZPUSOB FREZOVANI ~
    Q223=+110  ;PRUMER KRUHU ~
    Q368=+0    ;PRIDAVEK PRO STRANU ~
    Q207= AUTO ;FREZOVACI POSUV ~
    Q351=+1    ;ZPUSOB FREZOVANI ~
    Q201=-20   ;HLOUBKA ~
    Q202=+2    ;HLOUBKA PRISUVU ~
    Q369=+0    ;PRIDAVEK PRO DNO ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q338=+0    ;PRISUV NA CISTO ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q203=+0    ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q370=+1    ;PREKRYTI DRAHY NAST. ~
    Q366=+1    ;PONOROVAT ~
    Q385=+500  ;POSUV NA CISTO
40 CALL LBL 3
41 CYCL DEF 253 FREZOVANI DRAZKY ~
    Q215=+1    ;ZPUSOB FREZOVANI ~
    Q218=+90   ;DELKA DRAZKY ~
    Q219=+20   ;SIRKA DRAZKY ~
    Q368=+0    ;PRIDAVEK PRO STRANU ~
    Q374=+0    ;UHEL NATOCENI ~
    Q367=+0    ;POLOHA DRAZKY ~
    Q207= AUTO ;FREZOVACI POSUV ~
    Q351=+1    ;ZPUSOB FREZOVANI ~
    Q201=-10   ;HLOUBKA ~
    Q202=+1    ;HLOUBKA PRISUVU ~
    Q369=+0    ;PRIDAVEK PRO DNO ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q338=+0    ;PRISUV NA CISTO ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q203=-20   ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q366=+2    ;PONOROVAT ~
    Q385=+500  ;POSUV NA CISTO
42 CALL LBL 3
43 FN 0: Q374 =+90
44 CALL LBL 3
45 M9
46 * - vr-12-HM
47 TOOL CALL 23 Z S2000 F200
48 M13
49 CYCL DEF 200 VRTANI ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q201=-14.5 ;HLOUBKA ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q202=+15   ;HLOUBKA PRISUVU ~
    Q210=+0    ;CAS.PRODLEVA NAHORE ~
    Q203=-20   ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q211=+0    ;CAS. PRODLEVA DOLE
50 CALL LBL 4
51 FN 0: Q203 =-40
52 L  X-90  Y+90 R0 FMAX M89
53 L  Y+0 R0 FMAX
54 L  Y-90 R0 FMAX
55 L  X+0 R0 FMAX
56 L  X+90 R0 FMAX
57 L  Y+0 R0 FMAX
58 L  Y+90 R0 FMAX
59 L  X+0 R0 FMAX M99
60 M9
61 * - fr-5
62 TOOL CALL 10 Z S5000 F500
63 M13
64 CYCL DEF 251 PRAVUOUHLA KAPSA ~
    Q215=+1    ;ZPUSOB FREZOVANI ~
    Q218=+15   ;1. DELKA STRANY ~
    Q219=+15   ;2. DELKA STRANY ~
    Q220=+3    ;RADIUS V ROHU ~
    Q368=+0    ;PRIDAVEK PRO STRANU ~
    Q224=+0    ;UHEL NATOCENI ~
    Q367=+0    ;POLOHA KAPSY ~
    Q207= AUTO ;FREZOVACI POSUV ~
    Q351=+1    ;ZPUSOB FREZOVANI ~
    Q201=-15   ;HLOUBKA ~
    Q202=+2    ;HLOUBKA PRISUVU ~
    Q369=+0    ;PRIDAVEK PRO DNO ~
    Q206= AUTO ;POSUV NA HLOUBKU ~
    Q338=+0    ;PRISUV NA CISTO ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q203=+20   ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q370=+1    ;PREKRYTI DRAHY NAST. ~
    Q366=+1    ;PONOROVAT ~
    Q385=+500  ;POSUV NA CISTO
65 CALL LBL 4
66 M9
67 M2
68 * - koniec
69 LBL 3
70 L  X+0  Y+0  Z+50 R0 FMAX M99
71 LBL 0
72 LBL 4
73 CYCL DEF 221 RASTR V RADE ~
    Q225=-62   ;STARTBOD V 1.OSE ~
    Q226=-62   ;STARTBOD V 2.OSE ~
    Q237=+124  ;ROZTEC V 1. OSE ~
    Q238=+124  ;ROZTEC V 2. OSE ~
    Q242=+2    ;POCET SLOUPKU ~
    Q243=+2    ;POCET RADEK ~
    Q224=+0    ;UHEL NATOCENI ~
    Q200=+1    ;BEZPECNOSTNI VZDAL. ~
    Q203=-20   ;SOURADNICE POVRCHU ~
    Q204=+50   ;2. BEZPEC.VZDALENOST ~
    Q301=+1    ;NAJET BEZPEC.VYSKU
74 LBL 0
75 END PGM 4b MM `}};
const SAMPLE=`0 BEGIN PGM UKAZKA MM
1 BLK FORM 0.1 Z X+0 Y+0 Z-30
2 BLK FORM 0.2 X+100 Y+80 Z+0
3 * - OBVODOVA KONTURA
4 TOOL CALL 1 Z S4000 F800
5 L Z+100 R0 FMAX M3
6 L X-20 Y-20 R0 FMAX
7 L Z+2 R0 FMAX
8 L Z-5 R0 F300
9 APPR LCT X+5 Y+40 R+8 RL F600
10 L Y+75
11 RND R8
12 L X+95
13 RND R8
14 L Y+5
15 CHF 6
16 L X+5
17 L Y+40
18 DEP LCT X-20 Y+40 R+8 F1000
19 L Z+100 R0 FMAX
20 * - KAPSA
21 TOOL CALL 2 Z S5000 F600
22 L Z+100 R0 FMAX M3
23 CYCL DEF 251 RECTANGULAR POCKET ~
Q215=+0 ;MACHINING OPERATION ~
Q218=+40 ;FIRST SIDE LENGTH ~
Q219=+24 ;2ND SIDE LENGTH ~
Q220=+5 ;CORNER RADIUS ~
Q368=+0 ;ALLOWANCE FOR SIDE ~
Q224=+0 ;ANGLE OF ROTATION ~
Q367=+0 ;POCKET POSITION ~
Q207=+500 ;FEED RATE MILLING ~
Q351=+1 ;CLIMB OR UP-CUT ~
Q201=-10 ;DEPTH ~
Q202=+4 ;PLUNGING DEPTH ~
Q369=+0 ;ALLOWANCE FOR FLOOR ~
Q206=+150 ;FEED RATE FOR PLNGNG ~
Q338=+0 ;INFEED FOR FINISHING ~
Q200=+2 ;SET-UP CLEARANCE ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q370=+1 ;TOOL PATH OVERLAP ~
Q366=+1 ;PLUNGE ~
Q385=+500 ;FINISHING FEED RATE ~
Q439=+0 ;FEED REFERENCE
24 L X+50 Y+40 R0 FMAX M99
25 * - VRTANIE
26 TOOL CALL 3 Z S2500 F200
27 L Z+100 R0 FMAX M3
28 CYCL DEF 200 DRILLING ~
Q200=+2 ;SET-UP CLEARANCE ~
Q201=-15 ;DEPTH ~
Q206=+150 ;FEED RATE FOR PLNGNG ~
Q202=+5 ;PLUNGING DEPTH ~
Q210=+0 ;DWELL TIME AT TOP ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q211=+0 ;DWELL TIME AT DEPTH ~
Q395=+0 ;DEPTH REFERENCE
29 CYCL DEF 220 POLAR PATTERN ~
Q216=+50 ;CENTER IN 1ST AXIS ~
Q217=+40 ;CENTER IN 2ND AXIS ~
Q244=+60 ;PITCH CIRCLE DIAMETR ~
Q245=+0 ;STARTING ANGLE ~
Q246=+360 ;STOPPING ANGLE ~
Q247=+0 ;STEPPING ANGLE ~
Q241=+6 ;NR OF REPETITIONS ~
Q200=+2 ;SET-UP CLEARANCE ~
Q203=+0 ;SURFACE COORDINATE ~
Q204=+50 ;2ND SET-UP CLEARANCE ~
Q301=+1 ;MOVE TO CLEARANCE ~
Q365=+0 ;TYPE OF TRAVERSE
30 L Z+250 R0 FMAX M30
31 END PGM UKAZKA MM`;

/* ================= stav ================= */
let st={progs:{},tools:SAMPLE_TOOLS.map(t=>({...t})),cur:null,toolsUpd:0,pnts:{},pntsUpd:0};
let undoS=[],redoS=[];let sel=0;let sim=null;let mode='blk';let tab='ed';
const uid=()=>'p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function loadLocal(){try{const j=JSON.parse(localStorage.getItem(LS)||'null');if(j&&j.progs){st=Object.assign(st,j);return true}}catch(e){}return false}
function saveLocal(){try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}}
function newProg(name,unit,blocks,extra){const id=uid();const p=Object.assign({id,name,unit,blocks,updated:Date.now()},extra||{});st.progs[id]=p;return p}
if(!loadLocal()||!Object.keys(st.progs).length){const p=newProg('UKAZKA','MM',importText(SAMPLE),{sample:true});st.cur=p.id}
if(!st.progs[st.cur])st.cur=Object.keys(st.progs)[0];
// jednorazové doplnenie nástrojov SEED_TOOLS (len chýbajúce čísla, existujúce sa neprepisujú)
if((st.toolsSeed||0)<2){for(const t of SEED_TOOLS){const z=st.tools.find(q=>String(q.t)===t.t);if(z&&t.a&&z.a===undefined&&/CSINK|NAVRT/i.test(z.name||'')){z.a=t.a;st.toolsUpd=Date.now()}}let n=0;for(const t of SEED_TOOLS)if(!st.tools.some(z=>String(z.t)===t.t)){st.tools.push({...t});n++}st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));st.toolsSeed=2;if(n)st.toolsUpd=Date.now();saveLocal()}

const cur=()=>st.progs[st.cur];

/* ================= ukladanie (db) ================= */
let db=null,col=null,dbReady=false,dbFail=false;const wq={};
function status(){const p=cur();let s;
  if(p&&p.sample&&!p.dirty)s='ukážka – neuložená';
  else if(Object.values(wq).some(w=>w.t||w.busy))s='ukladám…';
  else if(dbReady)s='uložené v účte';
  else if(dbFail)s='uložené v tomto prehliadači';
  else s='uložené lokálne';
  $('saveSt').textContent=s}
function touch(p){p.updated=Date.now();p.dirty=true;saveLocal();queue(p.id);status()}
function queue(id){if(!db)return;const w=wq[id]||(wq[id]={});clearTimeout(w.t);w.t=setTimeout(()=>{w.t=null;flush(id)},900)}
async function flush(id){
  const w=wq[id];if(w.busy){w.again=true;return}
  w.busy=true;status();
  try{
    if(id==='tooltable'){await col.doc('tooltable').set({kind:'tools',tools:st.tools,updated:st.toolsUpd||Date.now()})}
    else if(id==='pointtables'){await col.doc('pointtables').set({kind:'pnts',pnts:st.pnts||{},updated:st.pntsUpd||Date.now()})}
    else{const p=st.progs[id];
      if(!p||p.deleted){await col.doc(id).delete();if(p)delete st.progs[id]}
      else{const body={kind:'pgm',name:p.name,unit:p.unit,blocks:p.blocks,updated:p.updated};
        if(JSON.stringify(body).length>250000){toast('Program je príliš veľký na uloženie v účte (limit ~250 kB). Uložený len lokálne.');}
        else{await col.doc(id).set(body);p.synced=true}}}
    saveLocal()
  }catch(e){if(e&&e.code==='quota_exceeded')toast('Úložisko je plné – zmažte staré programy');else if(e&&e.code==='unavailable'){setTimeout(()=>queue(id),2000)}else{dbFail=true;console.warn(e)}}
  w.busy=false;if(w.again){w.again=false;flush(id)}status()
}
(async()=>{
  try{
    const C=window.claude;if(!C||!C.use){dbFail=true;status();return}
    const [d,u]=await Promise.all([C.use('db'),C.use('user')]);
    const id=u&&await u.id();
    if(!d||!id){dbFail=true;status();return}
    db=d;col=db.collection('data/users/'+id);
    const tmo=setTimeout(()=>{if(!dbReady){dbFail=true;status()}},10000);
    col.onSnapshot(snap=>{
      if(snap.metadata.fromCache)return;
      clearTimeout(tmo);const first=!dbReady;dbReady=true;dbFail=false;
      const seen=new Set();let changed=false;
      for(const ds of snap.docs){const r=ds.data();if(!r)continue;
        if(ds.id==='tooltable'){if((r.updated||0)>(st.toolsUpd||0)&&!(wq.tooltable&&(wq.tooltable.t||wq.tooltable.busy))){st.tools=(r.tools||[]).map(t=>({...t}));st.toolsUpd=r.updated;changed=true}continue}
        if(ds.id==='pointtables'){if((r.updated||0)>(st.pntsUpd||0)&&!(wq.pointtables&&(wq.pointtables.t||wq.pointtables.busy))){st.pnts=JSON.parse(JSON.stringify(r.pnts||{}));st.pntsUpd=r.updated;changed=true}continue}
        if(r.kind!=='pgm')continue;seen.add(ds.id);
        const loc=st.progs[ds.id];const busy=wq[ds.id]&&(wq[ds.id].t||wq[ds.id].busy);
        if(!busy&&(!loc||(r.updated||0)>(loc.updated||0))){st.progs[ds.id]={id:ds.id,name:r.name,unit:r.unit,blocks:(r.blocks||[]).slice(),updated:r.updated,synced:true};changed=true;if(ds.id===st.cur){undoS=[];redoS=[]}}
        else if(loc)loc.synced=true}
      for(const p of Object.values(st.progs)){
        if(seen.has(p.id))continue;
        if(p.synced&&!(wq[p.id]&&(wq[p.id].t||wq[p.id].busy))){delete st.progs[p.id];changed=true;continue}
        if(p.dirty&&!p.synced)queue(p.id)}
      if(first&&snap.docs.every(x=>x.id!=='tooltable')&&st.toolsUpd)queue('tooltable');
      if(first&&snap.docs.every(x=>x.id!=='pointtables')&&st.pntsUpd)queue('pointtables');
      // ukážku zahodiť, ak má používateľ vlastné programy v účte
      if(first){for(const p of Object.values(st.progs))if(p.sample&&!p.dirty&&seen.size){delete st.progs[p.id];changed=true}}
      if(!st.progs[st.cur]){const k=Object.values(st.progs).sort((a,b)=>b.updated-a.updated)[0];if(k)st.cur=k.id;else{const p=newProg('UKAZKA','MM',importText(SAMPLE),{sample:true});st.cur=p.id}changed=true}
      saveLocal();status();if(changed){if(sel>=cur().blocks.length)sel=0;renderAll()}
    },e=>{clearTimeout(tmo);dbFail=true;status()});
  }catch(e){dbFail=true;status()}
})();

/* ================= editácia ================= */
function blocks(){return cur().blocks}
function snapshot(){undoS.push({id:st.cur,b:blocks().slice(),sel});if(undoS.length>150)undoS.shift();redoS=[]}
function commit(nb,ns){snapshot();const p=cur();p.blocks=nb;if(ns!==undefined)sel=ns;syncName(p);touch(p);renderAll()}
function syncName(p){const b=p.blocks;const n0=parse(b[0]||'');if(n0.t==='begin'){p.name=n0.name;p.unit=n0.unit;const l=b.length-1;const nl=parse(b[l]||'');if(nl.t==='end'&&(nl.name!==n0.name||nl.unit!==n0.unit))b[l]='END PGM '+n0.name+' '+n0.unit}}
function undo(){const u=undoS.pop();if(!u)return;if(u.id!==st.cur){undoS=[];return}redoS.push({id:st.cur,b:blocks().slice(),sel});const p=cur();p.blocks=u.b;sel=u.sel;syncName(p);touch(p);renderAll()}
function redo(){const u=redoS.pop();if(!u)return;undoS.push({id:st.cur,b:blocks().slice(),sel});const p=cur();p.blocks=u.b;sel=u.sel;syncName(p);touch(p);renderAll()}
function insertAt(arr){ // vloží za vybraný blok
  const b=blocks().slice();let at=Math.min(sel+1,b.length);const last=parse(b[b.length-1]||'');if(last.t==='end'&&at>b.length-1)at=b.length-1;if(at<1&&parse(b[0]||'').t==='begin')at=1;
  b.splice(at,0,...arr);commit(b,at+arr.length-1)}
function replaceRange(a,n,arr){const b=blocks().slice();b.splice(a,n,...arr);commit(b,a+arr.length-1)}

/* ================= zvýraznenie ================= */
function hlLine(line){
  if(/^\s*;/.test(line))return '<span class="k-cm">'+esc(line)+'</span>';
  if(/^\s*\*/.test(line))return '<span class="k-h">'+esc(line)+'</span>';
  const i=line.indexOf(';');let code=i<0?line:line.slice(0,i);const cm=i<0?'':line.slice(i);
  const m=/^(BLK FORM 0\.[12]|BLK FORM CYLINDER|TOOL CALL|TOOL DEF|CYCL DEF \d+(?:\.\d+)?|TCH PROBE \d+|PATTERN DEF|SEL PATTERN|CYCL CALL(?: POS| PAT)?|BEGIN PGM|END PGM|CALL LBL|CALL PGM|(?:APPR|DEP) P?L?[TNC]T?|TRANS DATUM \w+|PLANE \w+|FN \d+:|LBL|LP|L|CC|CR|CT|CP|C|RND|CHF|STOP)(?=\s|$)/.exec(code);
  let head='';if(m){head='<span class="k-kw">'+esc(m[0])+'</span>';code=code.slice(m[0].length)}
  const out=code.split(/(\s+)/).map(t=>{if(/^\s*$/.test(t))return t;let c='';
    if(/^I?[XYZABCUVW][+-]/.test(t)||/^I?P[RA][+-]/.test(t))c='k-c';
    else if(/^R[LR0]$/.test(t))c='k-rc';
    else if(/^F(MAX|AUTO|[+-]?[\d.Q])/.test(t))c='k-f';
    else if(/^M\d+$/.test(t))c='k-m';
    else if(/^Q[LRS]?\d+/.test(t))c='k-q';
    else if(/^(REP\d*|GOTO|IF|EQU|NE|GT|LT|DR[+-])$/.test(t))c='k-kw';
    return c?'<span class="'+c+'">'+esc(t)+'</span>':esc(t)});
  return head+out.join('')+(cm?'<span class="k-cm">'+esc(cm)+'</span>':'')
}

/* ================= vykreslenie zoznamu ================= */
let msgBy={};
function renderList(){
  const b=blocks();const L=$('list');
  L.innerHTML=b.map((blk,i)=>{
    const ls=blk.split('\n');const ms=msgBy[i]||[];const lv=ms.some(m=>m.l==='e')?' e':ms.length?' w':'';
    let body=hlLine(ls[0]);
    if(ls.length>1){
      if(i===sel)body+=ls.slice(1).map(l=>'<span class="qs">  '+hlLine(l)+'</span>').join('');
      else body+='<span class="qs">  … '+(ls.length-1)+' parametrov</span>'}
    const mh=ms.slice(0,3).map(m=>'<div class="msg '+m.l+'">'+(m.l==='e'?'✕ ':'! ')+esc(m.m)+'</div>').join('');
    return '<div class="row'+(i===sel?' sel':'')+lv+'" data-i="'+i+'"><span class="nr">'+i+'</span><code>'+body+'</code>'+mh+'</div>'}).join('');
  $('edInfo').textContent=b.length+' blokov';
  updBlkAct()}
function scrollSel(){const r=$('list').querySelector('.row.sel');if(r)r.scrollIntoView({block:'nearest'})}
function updBlkAct(){const b=blocks();const n=parse(b[sel]||'');const fixed=n.t==='begin'||n.t==='end';
  $('bDel').disabled=fixed;$('bDup').disabled=fixed;$('bUp').disabled=fixed||sel<=1;$('bDn').disabled=fixed||sel>=b.length-2;
  $('undo').disabled=!undoS.length;$('redo').disabled=!redoS.length}
function renderAll(){
  const p=cur();$('pgmName').textContent=p.name+(p.unit==='INCH'?' (inch)':'');
  runSim();renderList();renderChk();status();
  if(mode==='txt')$('txt').value=exportText(blocks());
  draw();
}
let lastStockKey=null;
function runSim(){
  try{sim=simulate(blocks(),st.tools,{pnt:st.pnts||{}})}catch(e){sim={nodes:[],moves:[],msgs:[{i:0,l:'e',m:'Vnútorná chyba simulácie: '+e.message}],stock:null,tools:[],stats:{lf:0,lr:0,time:0,zmin:0}}}
  msgBy={};for(const m of sim.msgs)(msgBy[m.i]=msgBy[m.i]||[]).push(m);
  // dĺžky pre prehrávanie
  {const s=sim.stock,key=s?s.min.concat(s.max).map(v=>Math.round(v*10)).join(','):'';if(key!==lastStockKey){const first=lastStockKey===null;lastStockKey=key;if(!first)setTimeout(()=>{if(typeof fitView==='function')fitView()},0)}}
  let acc=0;for(const mv of sim.moves){mv.a=acc;acc+=mv.len||0;let l=0;for(let k=1;k<mv.pts.length;k++){const a=mv.pts[k-1],b=mv.pts[k];l+=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])}mv.plen=l}sim.total=acc;
}
function fmtT(min){if(!isFinite(min))return '–';const s=Math.round(min*60);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
function renderChk(){
  const ne=sim.msgs.filter(m=>m.l==='e').length,nw=sim.msgs.length-ne;
  $('stats').innerHTML=`<div class="e"><b>${ne}</b><span>chyby</span></div><div class="w"><b>${nw}</b><span>upozornenia</span></div><div><b>${fmtT(sim.stats.time)}</b><span>odhad času (min:s)</span></div><div><b>${Math.round(sim.stats.lf)}</b><span>dráha posuvu [mm]</span></div>`;
  $('msgs').innerHTML=sim.msgs.length?sim.msgs.map(m=>`<li class="${m.l}"><button data-i="${m.i}"><span class="n">N${m.i}</span><span class="ic">${m.l==='e'?'✕':'!'}</span><span>${esc(m.m)}</span></button></li>`).join(''):'<li class="ok">Bez chýb a upozornení. Program je syntakticky v poriadku.</li>';
  $('tl').innerHTML=sim.tools.length?sim.tools.map(t=>`<span>N${t.i} T${esc(t.id)}${t.name?' '+esc(t.name):''} R${fnum(t.R)}${t.S?' S'+esc(t.S):''}</span>`).join(''):'<span>žiadny TOOL CALL</span>';
  const c=$('tabCnt');c.textContent=ne||nw||'';c.className='cnt'+(ne?'':' w');
}

/* ================= softklávesy ================= */
const CC_=['CYCL CALL','volanie cyklu','ccall'];
const GROUPS=[
 {n:'Dráhy',k:[['L','priamka','L'],['CC','stred kruhu','CC'],['C','kruh okolo CC','C'],['CR','kruh s R','CR'],['CT','tangenc. kruh','CT'],['RND','zaoblenie','RND'],['CHF','skosenie','CHF'],['APPR','nábeh','APPR'],['DEP','odjazd','DEP'],['LP','polárna priamka','LP'],['CP','polárny kruh','CP']]},
 {n:'Nástroj',k:[['TOOL CALL','vyvolanie','tcall'],['TOOL DEF','definícia','tdef'],['BLK FORM','polotovar','blk'],['STOP','zastavenie','stop'],['M30','koniec + odjazd','gEnd'],['Nástroje','tabuľka','tools']]},
 {n:'Vŕtanie',k:[[200,'vŕtanie'],[201,'vystružovanie'],[202,'vyvrtávanie'],[203,'univerz. vŕtanie'],[204,'zahlbovanie zospodu'],[205,'hlboké vŕtanie'],[208,'vyvŕtavanie frézou'],[240,'centrovanie'],[241,'delový vrták'],CC_,['CALL POS','volanie na pozícii','ccallpos']]},
 {n:'Závity',k:[[206,'závit s hlavou'],[207,'závit GS'],[209,'závit s lámaním'],[262,'frézovanie závitu'],[263,'závit + zahĺbenie'],[264,'vŕtanie + závit'],[265,'helix. vŕtanie + závit'],[267,'vonkajší závit'],CC_]},
 {n:'Kapsy a čapy',k:[[251,'pravouhlá kapsa'],[252,'kruhová kapsa'],[253,'drážka'],[254,'kruhová drážka'],[256,'pravouhlý čap'],[257,'kruhový čap'],[258,'mnohouholník'],CC_]},
 {n:'Plochy',k:[[233,'frézovanie čela'],[232,'frézovanie čela (starší)'],[230,'riadkovanie'],CC_]},
 {n:'SL kontúry',k:[[14,'kontúra (LBL)'],[20,'údaje kontúry'],[21,'predvŕtanie'],[22,'hrubovanie'],[23,'dokončenie dna'],[24,'dokončenie steny'],[25,'kontúrový ťah'],[276,'3D kontúrový ťah'],[270,'údaje ťahu'],[275,'trochoidálna drážka'],CC_]},
 {n:'Vzory',k:[['PATTERN DEF','vzor bodov','patdef'],['SEL PATTERN','tabuľka bodov','selpat'],['CALL PAT','volanie na vzore','ccallpat'],['Tabuľky','.PNT','pnts'],[220,'vzor na kružnici'],[221,'vzor v riadkoch'],[224,'kód DataMatrix']]},
 {n:'Transformácie',k:[[7,'nulový bod'],[8,'zrkadlenie'],[10,'rotácia'],[11,'mierka'],[26,'mierka osí'],['TRANS','TRANS DATUM','trans'],[247,'vzťažný bod'],[19,'rovina (starší)'],['PLANE','naklopenie','plane']]},
 {n:'Špeciálne',k:[[9,'čas zotrvania'],[12,'PGM CALL'],[13,'orientácia vretena'],[32,'tolerancia'],[225,'gravírovanie']]},
 {n:'Snímanie',k:[[400,'základné natočenie'],[410,'stred obdĺžnika vnútri'],[411,'stred obdĺžnika vonku'],[412,'stred diery'],[413,'stred čapu'],[417,'vzťažný bod v Z'],[1400,'snímanie polohy'],[1401,'snímanie kruhu'],[1402,'snímanie gule'],[1404,'drážka / výstupok'],[1410,'snímanie hrany'],[1411,'dva kruhy'],[1412,'šikmá hrana'],[1416,'priesečník hrán'],[1420,'snímanie roviny']]},
 {n:'Program',k:[['LBL','návestie','lbl'],['CALL LBL','podprogram / opak.','call'],['Q =','Q-parameter','qset'],['FN 9–12','podmienený skok','fnj'],[';','komentár','cmt'],['*','nadpis sekcie','head'],['…','ľubovoľný blok','raw']]},
 {n:'Šablóny',k:[['Štart','nástroj + M3','gStart'],['Obdĺžnik','kontúra','gRect'],['Kruh','kontúra','gCirc'],['Koniec','odjazd + M30','gEnd']]}
];
let grp=0;
function renderKeys(){
  $('grp').innerHTML=GROUPS.map((g,i)=>`<button role="tab" data-g="${i}" aria-selected="${i===grp}">${g.n}</button>`).join('');
  $('kgrid').innerHTML=GROUPS[grp].k.map(k=>{const isC=typeof k[0]==='number';const key=isC?'cyc'+k[0]:k[2];
    const lab=isC?(CY[k[0]]&&CY[k[0]].g==='probe'?'TCH '+k[0]:'CYCL '+k[0]):k[0];
    return `<button data-k="${key}"><b>${esc(lab)}</b><span>${esc(k[1])}</span></button>`}).join('')}

/* ================= formuláre ================= */
const Cf=(k,lab,o)=>Object.assign({k,t:'coord',lab:lab||k},o||{});
const N=(k,lab,o)=>Object.assign({k,t:'num',lab},o||{});
const T=(k,lab,o)=>Object.assign({k,t:'text',lab},o||{});
const SEG=(k,lab,opts,o)=>Object.assign({k,t:'seg',lab,opts},o||{});
const RC=SEG('R','Korekcia',[['','—'],['R0','R0'],['RL','RL'],['RR','RR']],{h:'RL = nástroj vľavo od kontúry, RR = vpravo, R0 = bez korekcie'});
const RC0=SEG('R','Korekcia',[['','—'],['R0','R0']]);
const FD={k:'F',t:'feed',lab:'Posuv F',h:'mm/min; FMAX = rýchloposuv (len v tomto bloku)'};
const MM=T('M','M funkcia',{h:'napr. 3 (vreteno CW), 8 (chladenie), 99 (volanie cyklu), 30 (koniec). Viac: „3 8“'});
const DRs=SEG('DR','Smer',[['+','DR+ proti hod.'],['-','DR− v smere hod.']]);
const RAD=N('RAD','Polomer R',{sign:1});
function tokPathVals(n){const v={};for(const a of['X','Y','Z','PR','PA'])if(n.c&&n.c[a])v[a]={v:n.c[a].v.replace(/^\+/,''),inc:n.c[a].inc};
  if(n.rc)v.R=n.rc;if(n.rad)v.RAD=n.rad.replace(/^\+/,'');if(n.dr)v.DR=n.dr;if(n.f)v.F=n.f;if(n.m&&n.m.length)v.M=n.m.join(' ');if(n.len)v.LEN=n.len.replace(/^\+/,'');if(n.cca)v.CCA=n.cca.replace(/^\+/,'');return v}
function coordTok(a,c){if(!c||c.v===undefined||String(c.v).trim()==='')return null;const s=sv(c.v);return (c.inc?'I':'')+a+s}
function pathStr(kw,v,order){
  const t=[kw];
  for(const k of order){
    if(['X','Y','Z','PR','PA'].includes(k)){const s=coordTok(k,v[k]);if(s)t.push(s)}
    else if(k==='LEN'&&v.LEN)t.push('LEN'+String(v.LEN).replace(/^\+/,''));
    else if(k==='CCA'&&v.CCA)t.push('CCA'+String(v.CCA).replace(/^\+/,''));
    else if(k==='RAD'&&v.RAD)t.push(kw==='RND'?'R'+String(v.RAD).replace(/^\+/,''):'R'+sv(v.RAD));
    else if(k==='DR'&&v.DR)t.push('DR'+v.DR);
    else if(k==='R'&&v.R)t.push(v.R);
    else if(k==='F'&&v.F)t.push('F'+v.F);
    else if(k==='M'&&v.M)for(const m of String(v.M).split(/[\s,]+/).filter(Boolean))t.push('M'+m.replace(/^M/i,''))}
  return t.join(' ')}
const PATHF={
 L:{t:'L – priamka',f:[Cf('X'),Cf('Y'),Cf('Z'),RC,FD,MM],o:['X','Y','Z','R','F','M'],d:{R:'R0'},help:'Priamkový pohyb. Zadajte len osi, ktoré sa menia. „I“ = prírastkovo.'},
 CC:{t:'CC – stred kruhu (pól)',f:[Cf('X'),Cf('Y')],o:['X','Y'],help:'Stred kruhu pre C a pól pre polárne súradnice LP/CP. Bez súradníc = posledná poloha.'},
 C:{t:'C – kruh okolo CC',f:[Cf('X'),Cf('Y'),Cf('Z'),DRs,RC,FD,MM],o:['X','Y','Z','DR','R','F','M'],d:{DR:'+'},help:'Kruhový oblúk okolo stredu CC do koncového bodu. Koncový bod = štart → celý kruh.'},
 CR:{t:'CR – kruh s polomerom',f:[Cf('X'),Cf('Y'),RAD,DRs,RC,FD,MM],o:['X','Y','RAD','DR','R','F','M'],d:{DR:'+'},help:'R+ = oblúk menší ako 180°, R− = väčší ako 180°.'},
 CT:{t:'CT – tangenciálny kruh',f:[Cf('X'),Cf('Y'),Cf('Z'),RC,FD,MM],o:['X','Y','Z','R','F','M'],help:'Oblúk plynulo nadväzuje na predchádzajúci prvok kontúry.'},
 RND:{t:'RND – zaoblenie rohu',f:[N('RAD','Polomer R'),FD],o:['RAD','F'],help:'Zaoblí roh medzi predchádzajúcim a nasledujúcim prvkom.'},
 CHF:{t:'CHF – skosenie',f:[N('LEN','Dĺžka')],o:[],help:'Skosenie rohu – dĺžka na každej strane.'},
 LP:{t:'LP – polárna priamka',f:[Cf('PR','PR polomer'),Cf('PA','PA uhol'),Cf('Z'),RC,FD,MM],o:['PR','PA','Z','R','F','M'],help:'Priamka v polárnych súradniciach okolo pólu CC.'},
 CP:{t:'CP – polárny kruh / skrutkovica',f:[Cf('PA','PA uhol'),Cf('Z'),DRs,RC,FD,MM],o:['PA','Z','DR','R','F','M'],d:{DR:'+',PA:{v:'360',inc:true}},help:'Kruh okolo pólu CC; s IZ vznikne skrutkovica (helix).'}
};
const AMODES={APPR:{LT:['X','Y','Z','LEN','R','F'],LN:['X','Y','Z','LEN','R','F'],CT:['X','Y','Z','CCA','RAD','R','F'],LCT:['X','Y','Z','RAD','R','F']},DEP:{LT:['LEN','F'],LN:['LEN','F'],CT:['CCA','RAD','F'],LCT:['X','Y','Z','RAD','F']}};
const AHELP={LT:'priamka tangenciálne k prvému prvku, dĺžka LEN',LN:'priamka kolmo na prvý prvok, dĺžka LEN',CT:'kruhový oblúk o uhle CCA a polomere R',LCT:'priamka + tangenciálny oblúk s polomerom R'};
const AF={X:Cf('X'),Y:Cf('Y'),Z:Cf('Z'),LEN:N('LEN','Dĺžka LEN'),CCA:N('CCA','Uhol CCA'),RAD:N('RAD','Polomer R'),R:SEG('R','Korekcia',[['RL','RL'],['RR','RR']]),F:FD};

let F=null; // aktuálny formulár {spec,vals,edit:{a,n}}
function openForm(spec,vals,edit){sheetCb=null;F={spec,vals:vals||{},edit};drawForm()}
function fieldHTML(f,v){
  const id='f_'+f.k;const val=v[f.k];const h=f.h?`<div class="h">${esc(f.h)}</div>`:'';
  const lab=`<label for="${id}">${esc(f.lab)}</label>`;
  if(f.t==='coord'){const vv=val||{};return `<div class="f">${lab}<div class="iw"><button type="button" data-inc="${f.k}" aria-pressed="${!!vv.inc}" title="Prírastkovo">I</button><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(vv.v||'')}"><button type="button" data-pm="${id}" aria-label="Zmeniť znamienko">±</button><button type="button" data-qb="${id}" title="Q-parameter">Q</button></div>${h}</div>`}
  if(f.t==='num'){return `<div class="f${f.q?' q':''}">${lab}<div class="iw"><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(val==null?'':val)}"><button type="button" data-pm="${id}" aria-label="Zmeniť znamienko">±</button>${f.q?'':`<button type="button" data-qb="${id}" title="Q-parameter">Q</button>`}</div>${h}</div>`}
  if(f.t==='text'){return `<div class="f">${lab}<div class="iw"><input id="${id}" autocomplete="off" ${f.up!==false?'autocapitalize="characters"':''} value="${esc(val==null?'':val)}"></div>${h}</div>`}
  if(f.t==='area'){return `<div class="f" style="grid-template-columns:1fr">${lab}<textarea class="ta mono" id="${id}" spellcheck="false" autocapitalize="characters">${esc(val==null?'':val)}</textarea>${h}</div>`}
  if(f.t==='seg'){return `<div class="f"><label>${esc(f.lab)}</label><div class="chips" role="group">${f.opts.map(o=>`<button type="button" data-seg="${f.k}" data-v="${esc(o[0])}" aria-pressed="${(val||'')===o[0]}">${esc(o[1])}</button>`).join('')}</div>${h}</div>`}
  if(f.t==='chk'){const set=new Set(val||[]);return `<div class="f"><label>${esc(f.lab)}</label><div class="chips">${f.opts.map(o=>`<button type="button" data-chk="${f.k}" data-v="${o}" aria-pressed="${set.has(o)}">${o}</button>`).join('')}</div>${h}</div>`}
  if(f.t==='feed'){const m=val==='MAX'||val==='AUTO'?val:'';return `<div class="f">${lab}<div class="iw"><input id="${id}" inputmode="decimal" autocomplete="off" value="${esc(m?'':(val||''))}" placeholder="${m?'F'+m:''}"><button type="button" data-fm="MAX" aria-pressed="${m==='MAX'}">FMAX</button></div>${h}</div>`}
  if(f.t==='tools'){return `<div class="f" style="grid-template-columns:1fr"><label>Z tabuľky nástrojov</label><div class="chips">${st.tools.map(t=>`<button type="button" data-tool="${esc(t.t)}">T${esc(t.t)} ${esc(t.name||'')} <span style="opacity:.7">R${esc(t.r)}</span></button>`).join('')||'<span class="note">Tabuľka je prázdna</span>'}</div></div>`}
  if(f.t==='pnlist'){const ns=Object.keys(st.pnts||{}).sort();return `<div class="f" style="grid-template-columns:1fr"><label>Tabuľky v aplikácii</label><div class="chips">${ns.map(n=>`<button type="button" data-pnt="${esc(n)}">${esc(n)}.PNT <span style="opacity:.7">${st.pnts[n].rows.length} b.</span></button>`).join('')||'<span class="note">Žiadna – vytvorte ju v menu → Tabuľky bodov</span>'}</div></div>`}
  if(f.t==='sec')return `<div class="sec">${esc(f.lab)}</div>`;
  if(f.t==='note')return `<p class="note">${esc(f.lab)}</p>`;
  return ''}
function fields(){return typeof F.spec.f==='function'?F.spec.f(F.vals):F.spec.f}
function readForm(){const v=F.vals;for(const f of fields()){const el=$('f_'+f.k);
  if(f.t==='coord'){v[f.k]=Object.assign({},v[f.k]||{},{v:el.value.trim()})}
  else if(f.t==='num'||f.t==='text'||f.t==='area')v[f.k]=el.value;
  else if(f.t==='feed'){if(el.value.trim()!=='')v.F=el.value.trim().replace(',','.');else if(v.F!=='MAX'&&v.F!=='AUTO')v.F=''}}
  return v}
function drawForm(){
  const s=F.spec;$('shT').textContent=s.t;
  $('shB').innerHTML=(s.help?`<p class="note">${esc(s.help)}</p>`:'')+'<div class="fl">'+fields().map(f=>fieldHTML(f,F.vals)).join('')+'</div>';
  $('shF').innerHTML=`<div class="prev" id="prev"></div><div class="btns">${F.edit&&!s.noDel?'<button class="btn dng" id="fDel">Zmazať</button>':''}<button class="btn" id="fCan">Zrušiť</button><button class="btn pri" id="fOk">${F.edit?'Uložiť':'Vložiť'}</button></div>`;
  showSheet();updPrev();
  const first=$('shB').querySelector('input,textarea');if(first&&window.matchMedia('(min-width:900px)').matches)first.focus()}
function build(){try{return F.spec.b(readForm())}catch(e){return null}}
function updPrev(){const r=build();const p=$('prev');if(!p)return;
  if(!r||!r.length){p.textContent='—';return}
  const errs=[];r.forEach(x=>{const n=parse(x);if(n.t==='unk'||(n.extra&&n.extra.length))errs.push(x.split('\n')[0])});
  p.innerHTML=r.map(x=>x.split('\n').map(hlLine).join('\n')).join('\n')+(errs.length?'\n<span style="color:var(--err)">✕ blok obsahuje neplatnú syntax</span>':'')}
function okForm(){const r=build();if(!r||!r.length){toast('Vyplňte formulár');return}
  if(F.spec.check){const m=F.spec.check(F.vals);if(m){toast(m);return}}
  const ed=F.edit;hideSheet();if(ed)replaceRange(ed.a,ed.n,r);else insertAt(r);scrollSel()}

/* -- konkrétne formuláre -- */
function pathSpec(kw){const P=PATHF[kw];return{t:P.t,help:P.help,f:P.f,b:v=>{if(kw==='CHF'){const l=String(v.LEN||'').trim();return l?['CHF '+l.replace(/^\+/,'')]:null}return[pathStr(kw,v,P.o)]}}}
function apprSpec(kw){return{t:kw==='APPR'?'APPR – nábeh na kontúru':'DEP – odjazd z kontúry',
  help:kw==='APPR'?'Nábeh na prvý bod kontúry s korekciou RL/RR. Nasledujúci blok má byť prvý prvok kontúry.':'Odjazd z posledného bodu kontúry. Korekcia sa zruší (R0).',
  f:v=>[SEG('mode','Spôsob',Object.keys(AMODES[kw]).map(k=>[k,k]),{h:AHELP[v.mode]||''}),...AMODES[kw][v.mode].map(k=>AF[k])],
  b:v=>[pathStr(kw+' '+v.mode,v,AMODES[kw][v.mode])]}}
function toolSpec(){return{t:'TOOL CALL – vyvolanie nástroja',help:'Číslo alebo názov nástroja z tabuľky, os nástroja, otáčky S a posuv F.',
  f:[{k:'tools',t:'tools'},T('T','Nástroj',{h:'číslo (5) alebo názov v úvodzovkách ("FREZA_D10")',up:false}),SEG('ax','Os',[['Z','Z'],['X','X'],['Y','Y']]),N('S','Otáčky S'),N('F','Posuv F'),N('DL','DL'),N('DR','DR',{h:'Delta hodnoty dĺžky a polomeru (prídavok)'})],
  b:v=>{const t=String(v.T||'').trim();if(!t)return null;const tt=/^\d+$/.test(t)||/^QS?\d+$/i.test(t)||/^".*"$/.test(t)?t:'"'+t+'"';
    const r=['TOOL CALL',tt,v.ax||'Z'];if(v.S)r.push('S'+String(v.S).replace(/^\+/,''));if(v.F)r.push('F'+String(v.F).replace(/^\+/,''));if(v.DL&&+v.DL!==0)r.push('DL'+sv(v.DL));if(v.DR&&+v.DR!==0)r.push('DR'+sv(v.DR));return[r.join(' ')]}}}
function tcallVals(n){return{T:n.tool,ax:n.ax||'Z',S:n.S,F:n.F,DL:n.DL?n.DL.replace(/^\+/,''):'',DR:n.DR?n.DR.replace(/^\+/,''):''}}
const tdefSpec={t:'TOOL DEF – definícia nástroja',help:'Predvoľba nástroja (výmena nástroja vopred). Dĺžka L, polomer R a rádius rohu R2 sú voliteľné.',f:[T('T','Nástroj'),N('L','Dĺžka L'),N('R','Polomer R'),N('R2','Rádius rohu R2',{h:'0 = valcová, R2 = R guľová fréza'})],
  b:v=>{const t=String(v.T||'').trim();if(!t)return null;const r=['TOOL DEF',t];if(v.L)r.push('L'+sv(v.L));if(v.R)r.push('R'+sv(v.R));if(v.R2&&+v.R2!==0)r.push('R2'+sv(v.R2));return[r.join(' ')]}};
const blkSpec={t:'BLK FORM – polotovar',help:'Kváder polotovaru pre grafiku: MIN bod (0.1) a MAX bod (0.2). „I“ pri MAX = rozmer prírastkovo.',
  f:[SEG('ax','Os nástroja',[['Z','Z'],['Y','Y'],['X','X']]),{t:'sec',k:'s1',lab:'MIN bod'},Cf('X1','X',{inc:false}),Cf('Y1','Y'),Cf('Z1','Z'),{t:'sec',k:'s2',lab:'MAX bod'},Cf('X2','X'),Cf('Y2','Y'),Cf('Z2','Z')],
  b:v=>{const c=(a,k)=>coordTok(a,v[k])||a+'+0';return['BLK FORM 0.1 '+(v.ax||'Z')+' '+['X','Y','Z'].map(a=>c(a,a+'1').replace(/^I/,'')).join(' '),'BLK FORM 0.2 '+['X','Y','Z'].map(a=>c(a,a+'2')).join(' ')]}};
function blkVals(n1,n2){const v={ax:n1.ax};for(const a of['X','Y','Z']){if(n1.c[a])v[a+'1']={v:n1.c[a].v.replace(/^\+/,'')};if(n2&&n2.c[a])v[a+'2']={v:n2.c[a].v.replace(/^\+/,''),inc:n2.c[a].inc}}return v}
const cHead=nr=>(CY[nr].g==='probe'?'TCH PROBE ':'CYCL DEF ')+nr+' '+CY[nr].n;
function cycSpec(nr){const c=CY[nr];return{t:cHead(nr),help:CHELP[nr]||'',
  f:[...c.q.map(q=>typeof q==='string'?T('Q'+q,'Q'+q,{q:1,h:QD[q][1],up:false}):N('Q'+q,'Q'+q,{q:1,h:(QD[q]?QD[q][1]:'')}))],
  b:v=>{const ls=[cHead(nr)];for(const q of c.q){let x=String(v['Q'+q]==null?'':v['Q'+q]).trim();
      if(typeof q==='string'){x=x.replace(/"/g,'');ls.push('Q'+q+'="'+x+'" ;'+qCmt(nr,q));continue}
      x=x.replace(',','.');if(x==='')x=String(qDef(nr,q));ls.push('Q'+q+'='+sv(x)+' ;'+qCmt(nr,q))}return[ls.join('\n')]},
  check:v=>{for(const q of c.q){if(typeof q==='string')continue;const x=String(v['Q'+q]||'').trim();if(x&&isNaN(val(sv(x.replace(',','.')),{})))return 'Q'+q+': neplatná hodnota'}return null}}}
const CHELP={224:'Prevedie text QS501 na kód DataMatrix a na každej tmavej bunke vykoná naposledy definovaný obrábací cyklus (napr. 200 s malou hĺbkou). Cyklus je aktívny hneď po definícii – netreba CYCL CALL. Q225/Q226 = ľavý dolný roh, začína sa ľavým horným riadkom.',
 276:'Ako cyklus 25, ale berie aj súradnice Z z podprogramu kontúry (3D kontúra). Pred ním CYCL DEF 14 a odporúčaný 270. Q1=0: jeden prechod po 3D kontúre.',
 1400:'Snímanie polohy jedného bodu v smere Q372 (±1 X, ±2 Y, ±3 Z). Snímacie cykly sa nesimulujú – kontroluje sa syntax a korekcia R0.',1401:'Snímanie stredu a priemeru diery alebo čapu (Q1115: 0 diera, 1 čap).',1402:'Snímanie stredu gule.',
 1404:'Snímanie stredu a šírky drážky alebo výstupku.',1410:'Snímanie dvoch bodov na hrane – natočenie obrobku. Q1121=1 ho uloží ako základné natočenie.',1411:'Snímanie dvoch kruhov (dier/čapov) – natočenie spojnice ich stredov.',
 1412:'Snímanie šikmej hrany pod menovitým uhlom Q1130.',1416:'Priesečník dvoch hrán (roh) – snímanie dvoch priamok.',1420:'Snímanie troch bodov roviny – natočenie roviny (napr. pre PLANE).',200:'Pred volaním: nástroj nad stredom diery (L X Y R0 FMAX), potom CYCL CALL alebo M99.',201:'Vystružovanie – zanorenie posuvom Q206, výjazd posuvom Q208.',202:'Vyvrtávanie s orientovaným zastavením vretena a odsunutím od steny (Q214, Q336). Vyžaduje stroj s orientáciou vretena.',
 203:'Vŕtanie s odoberaním prísuvu, lámaním triesky a časom zotrvania.',204:'Zahlbovanie zospodu vyvrtávacou tyčou: Q250 hrúbka materiálu, Q249 hĺbka zahĺbenia. Vyžaduje orientáciu vretena.',
 205:'Hlboké vŕtanie s predzastavením a lámaním triesky.',206:'Rezanie závitu s vyrovnávacou hlavou. Posuv = otáčky × stúpanie.',207:'Vŕtanie závitu bez vyrovnávacej hlavy (synchrónne). Otáčky v TOOL CALL, stúpanie Q239.',
 208:'Vyvŕtanie diery frézou po skrutkovici.',209:'Synchrónne rezanie závitu s lámaním triesky.',240:'Q343=1: hĺbka sa počíta z priemeru Q344 (uhol hrotu z tabuľky nástrojov).',
 241:'Vŕtanie delovým vrtákom – otáčky a chladenie pri zanáraní a výjazde (Q426–Q430).',
 262:'Frézovanie vnútorného závitu. Volajte v strede diery. Nástroj = závitová fréza z tabuľky.',263:'Frézovanie závitu so zahĺbením.',264:'Vŕtanie a frézovanie závitu jedným nástrojom.',265:'Vŕtanie a frézovanie závitu po skrutkovici (bez predvŕtania).',267:'Frézovanie vonkajšieho závitu. Volajte v strede čapu.',
 251:'Volajte s nástrojom v strede kapsy (Q367=0). Polomer rohu Q220 ≥ polomer nástroja.',252:'Volajte s nástrojom v strede kapsy.',253:'Volajte v strede drážky (Q367=0).',254:'Kruhová drážka: stred roztečnej kružnice Q216/Q217, priemer Q375.',256:'Volajte v strede čapu.',257:'Volajte v strede čapu.',258:'Mnohouholníkový čap – volajte v strede.',
 233:'Volajte v štartovacom (ľavom dolnom) rohu plochy.',232:'Frézovanie čela – štart Q225/Q226, rozmery Q218/Q219.',230:'Riadkové frézovanie plochy (starší cyklus).',
 20:'Údaje kontúry pre SL cykly 21–24. Musí byť pred nimi; je aktívny hneď po definícii.',21:'Predvŕtanie pre SL kontúru.',22:'Hrubovanie SL kontúry (kapsa / ostrovy z CYCL DEF 14). Volanie: CYCL CALL.',23:'Dokončenie dna SL kontúry.',24:'Dokončenie steny SL kontúry.',
 25:'Ťah po otvorenej alebo uzavretej kontúre z CYCL DEF 14 s korekciou podľa RL/RR v kontúre.',270:'Spôsob nábehu a odjazdu pre cyklus 25.',275:'Trochoidálna drážka po kontúre z CYCL DEF 14.',
 220:'Automaticky volá naposledy definovaný obrábací cyklus v každom bode vzoru. Q200/Q203/Q204 vzoru majú prednosť.',221:'Automaticky volá naposledy definovaný obrábací cyklus v každom bode mriežky.',
 225:'Gravírovanie textu QS500. Volanie CYCL CALL v štartovacom bode textu.',247:'Aktivuje vzťažný bod z tabuľky vzťažných bodov.',
 400:'Základné natočenie zo dvoch bodov na priamke.',410:'Vzťažný bod v strede vnútorného obdĺžnika.',411:'Vzťažný bod v strede vonkajšieho obdĺžnika.',412:'Vzťažný bod v strede diery (vnútorný kruh).',413:'Vzťažný bod v strede čapu (vonkajší kruh).',417:'Vzťažný bod v osi snímača (Z na povrchu).'};
function cycVals(n){const v={};for(const q in n.q)v['Q'+q]=String(n.q[q]).replace(/^\+/,'').replace(/^"(.*)"$/,'$1');return v}
function cycDefaults(nr){const v={};for(const q of CY[nr].q)v['Q'+q]=typeof q==='string'?String(QD[q][2]).replace(/"/g,''):String(qDef(nr,q));
  if(CY[nr].g==='probe')return v;const p=lastCycQ();for(const q of[200,203,204])if(p[q]!==undefined&&CY[nr].q.includes(q))v['Q'+q]=p[q];return v}
function lastCycQ(){const b=blocks();for(let i=Math.min(sel,b.length-1);i>=0;i--){const n=parse(b[i]);if(n.t==='cycdef'&&!n.probe){const o={};for(const q in n.q)o[q]=String(n.q[q]).replace(/^\+/,'');return o}}return{}}
const strip=x=>String(x==null?'':x).trim().replace(/^\+/,'');
function oldSpec(nr){
  const head='CYCL DEF '+nr+'.0 '+OLD[nr];const t='CYCL DEF '+nr+' '+OLD[nr];
  if(nr===7)return{t,help:'Posunie nulový bod. Zrušenie: X+0 Y+0 Z+0.',f:[Cf('X'),Cf('Y'),Cf('Z')],b:v=>{const r=[head];let k=1;for(const a of['X','Y','Z']){const x=coordTok(a,v[a]);if(x)r.push('CYCL DEF 7.'+(k++)+' '+x)}return r.length>1?r:null}};
  if(nr===8)return{t,help:'Zrkadlí os(i). Bez osí = zrušenie zrkadlenia.',f:[{k:'ax',t:'chk',lab:'Osi',opts:['X','Y','Z']}],b:v=>[head,'CYCL DEF 8.1 '+(v.ax||[]).join(' ')]};
  if(nr===10)return{t,help:'Natočí súradnicový systém okolo osi nástroja. ROT+0 = zrušenie.',f:[Cf('ROT','Uhol ROT')],b:v=>{const x=coordTok('ROT',v.ROT);return x?[head,'CYCL DEF 10.1 '+x]:null}};
  if(nr===11)return{t,help:'Zmena mierky obrysov. SCL 1 = zrušenie.',f:[N('SCL','Faktor SCL')],b:v=>v.SCL?[head,'CYCL DEF 11.1 SCL '+strip(v.SCL)]:null};
  if(nr===26)return{t,help:'Rôzna mierka pre jednotlivé osi so stredom CCX/CCY. Faktor 1 = bez zmeny.',f:[N('X','Faktor X'),N('Y','Faktor Y'),N('Z','Faktor Z'),N('CCX','Stred CCX'),N('CCY','Stred CCY')],
    b:v=>{const r=[];for(const a of['X','Y','Z'])if(strip(v[a]))r.push(a+strip(v[a]));if(!r.length)return null;r.push('CCX'+sv(v.CCX||'0'),'CCY'+sv(v.CCY||'0'));return[head,'CYCL DEF 26.1 '+r.join(' ')]}};
  if(nr===9)return{t,help:'Zastavenie posuvu na zadaný čas.',f:[N('VT','Čas [s]')],b:v=>v.VT?[head,'CYCL DEF 9.1 DWELL '+strip(v.VT)]:null};
  if(nr===12)return{t,help:'Z programu sa stane obrábací cyklus – volá sa CYCL CALL alebo M99.',f:[T('PGM','Program',{h:'napr. TNC:\\nc_prog\\KAPSA.H',up:false})],b:v=>v.PGM?[head,'CYCL DEF 12.1 PGM '+String(v.PGM).trim()]:null};
  if(nr===13)return{t,help:'Orientované zastavenie vretena (M19) na uhol.',f:[N('A','Uhol')],b:v=>[head,'CYCL DEF 13.1 ANGLE '+strip(v.A||'0')]};
  if(nr===14)return{t,help:'Zoznam podprogramov kontúry pre SL cykly. Prvá kontúra = kapsa, ďalšie = ostrovy (alebo podľa RL/RR a smeru).',f:[T('L','Návestia',{h:'čísla LBL oddelené medzerou, napr. 1 2 3'})],
    b:v=>{const l=String(v.L||'').trim().split(/[\s,/]+/).filter(Boolean);return l.length?[head,'CYCL DEF 14.1 CONTOUR LABEL'+l.join(' /')]:null}};
  if(nr===19)return{t,help:'Naklopenie roviny (starší spôsob, odporúča sa PLANE). Hodnoty 0 = zrušenie.',f:[N('A','A'),N('B','B'),N('C','C')],b:v=>{const r=['A','B','C'].filter(a=>strip(v[a])!=='').map(a=>a+sv(v[a]));return r.length?[head,'CYCL DEF 19.1 '+r.join(' ')]:[head,'CYCL DEF 19.1']}};
  if(nr===32)return{t,help:'Tolerancia dráhy pri obrábaní kontúr (HSC). T bez hodnoty = zrušenie.',f:[N('TT','Tolerancia T'),SEG('HSC','Režim',[['0','0 – dokončenie'],['1','1 – hrubovanie']]),N('TA','Tolerancia rot. osí TA')],
    b:v=>{const r=[head,'CYCL DEF 32.1 T'+strip(v.TT)];if(v.TT)r.push('CYCL DEF 32.2 HSC-MODE:'+(v.HSC||'0')+(v.TA?' TA'+strip(v.TA):''));return r}};
}
function oldGroup(i){const b=blocks();const n=parse(b[i]);if(n.t!=='oldcyc')return null;let a=i;while(a>0){const p=parse(b[a]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)a--;else break}
  const h=parse(b[a]);if(!(h.t==='oldcyc'&&h.n===n.n&&h.sub===0))return null;let e=a+1;while(e<b.length){const p=parse(b[e]);if(p.t==='oldcyc'&&p.n===n.n&&p.sub>0)e++;else break}return{a,n:e-a,nr:n.n,subs:b.slice(a+1,e).map(parse)}}
function oldVals(g){const v={};for(const s of g.subs){const r=s.rest;let m;
  if(g.nr===7&&(m=/^(I?)([XYZ])(.+)$/.exec(r)))v[m[2]]={v:m[3].replace(/^\+/,''),inc:!!m[1]};
  if(g.nr===8)v.ax=r.split(/\s+/).filter(x=>/^[XYZ]$/.test(x));
  if(g.nr===10&&(m=/^(I?)ROT\s*(.+)$/.exec(r)))v.ROT={v:m[2].replace(/^\+/,''),inc:!!m[1]};
  if(g.nr===11&&(m=/SCL\s*(.+)$/.exec(r)))v.SCL=m[1];
  if(g.nr===26){for(const a of['X','Y','Z']){m=new RegExp('(?:^|\\s)'+a+'\\s*([\\d.]+)').exec(r);if(m)v[a]=m[1]}if((m=/CCX\s*([+-]?[\d.]+)/.exec(r)))v.CCX=strip(m[1]);if((m=/CCY\s*([+-]?[\d.]+)/.exec(r)))v.CCY=strip(m[1])}
  if(g.nr===9&&(m=/(?:V\.CAS|DWELL)\s*(.+)$/.exec(r)))v.VT=m[1];
  if(g.nr===12&&(m=/PGM\s*(.+)$/.exec(r)))v.PGM=m[1];
  if(g.nr===13&&(m=/ANGLE\s*(.+)$/.exec(r)))v.A=m[1];
  if(g.nr===14&&(m=/^(?:CONTOUR\s*LABEL|KONTUR\s*-?\s*LABEL|LBL\s+OBRYSU|LBL\s+KONTURY|LABEL|LBL)\s*(.+)$/.exec(r.trim())))v.L=m[1].split('/').map(x=>x.trim()).join(' ');
  if(g.nr===19)for(const a of['A','B','C']){m=new RegExp('\\b'+a+'([+-][\\d.]+)').exec(r);if(m)v[a]=strip(m[1])}
  if(g.nr===32&&s.sub===1&&(m=/T\s*(.*)$/.exec(r)))v.TT=m[1];
  if(g.nr===32&&s.sub===2){if((m=/HSC-MODE:\s*(\d)/.exec(r)))v.HSC=m[1];if((m=/TA\s*([\d.]+)/.exec(r)))v.TA=m[1]}}return v}
const transSpec={t:'TRANS DATUM – posunutie nulového bodu',f:v=>[SEG('mode','Režim',[['AXIS','AXIS – posun'],['RESET','RESET – zrušiť']]),...(v.mode==='RESET'?[]:[Cf('X'),Cf('Y'),Cf('Z')])],
  b:v=>v.mode==='RESET'?['TRANS DATUM RESET']:['TRANS DATUM AXIS '+['X','Y','Z'].map(a=>coordTok(a,v[a])).filter(Boolean).join(' ')]};
const planeSpec={t:'PLANE – naklopenie roviny',help:'Priestorové uhly SPA/SPB/SPC. Konkrétne voľby (TURN/STAY, SYM, TABLE ROT) závisia od kinematiky stroja – overte s príručkou stroja.',
  f:v=>[SEG('mode','Funkcia',[['SPATIAL','SPATIAL'],['RESET','RESET']]),...(v.mode==='RESET'?[]:[N('SPA','SPA'),N('SPB','SPB'),N('SPC','SPC')]),SEG('pos','Polohovanie',[['TURN','TURN (natočiť)'],['STAY','STAY (bez pohybu)']])],
  b:v=>v.mode==='RESET'?['PLANE RESET '+(v.pos==='TURN'?'TURN MB MAX FMAX':'STAY')]:['PLANE SPATIAL SPA'+sv(v.SPA||'0')+' SPB'+sv(v.SPB||'0')+' SPC'+sv(v.SPC||'0')+' '+(v.pos==='TURN'?'TURN MB MAX FMAX SYM- TABLE ROT':'STAY')]};
const ccallSpec={t:'CYCL CALL – volanie cyklu',help:'Zavolá naposledy definovaný obrábací cyklus v aktuálnej polohe. Alternatíva: M99 v bloku L.',f:[MM],b:v=>[pathStr('CYCL CALL',v,['M'])]};
const PTY=[['POS','body'],['ROW','rad'],['PAT','mriežka'],['FRAME','rámik'],['CIRC','kruh'],['PITCHCIRC','výsek']];
const PHELP={POS:'Až 9 ľubovoľných bodov (absolútne súradnice).',ROW:'Body v jednom rade: začiatok X/Y, rozstup D, počet NUM, natočenie ROT.',PAT:'Mriežka bodov: rozstupy DX/DY, počty NUMX/NUMY; ROTX/ROTY skosia osi.',FRAME:'Ako mriežka, ale len body na obvode (rámik).',CIRC:'Body rovnomerne po celej kružnici: stred, priemer D, štartovací uhol, počet.',PITCHCIRC:'Body na kružnici s uhlovým krokom STEP.'};
const PF={POS:[],ROW:['X','Y','D','NUM','ROT','Z'],PAT:['X','Y','DX','DY','NUMX','NUMY','ROT','ROTX','ROTY','Z'],CIRC:['X','Y','D','START','NUM','Z'],PITCHCIRC:['X','Y','D','START','STEP','NUM','Z']};PF.FRAME=PF.PAT;
const PLAB={X:['X','začiatok / stred X'],Y:['Y','začiatok / stred Y'],D:['D','rozstup (rad) / priemer kružnice'],NUM:['NUM','počet bodov'],ROT:['ROT','natočenie celého vzoru [°]'],Z:['Z','povrch obrobku – pripočíta sa ku Q203 cyklu'],DX:['DX','rozstup v X'],DY:['DY','rozstup v Y'],NUMX:['NUMX','počet stĺpcov'],NUMY:['NUMY','počet riadkov'],ROTX:['ROTX','skosenie hlavnej osi [°]'],ROTY:['ROTY','skosenie vedľajšej osi [°]'],START:['START','uhol 1. bodu [°]'],STEP:['STEP','uhlový krok [°]']};
const pnum=(k,x,ty)=>{x=String(x==null||x===''?'0':x).trim().replace(',','.');if(/^NUM/.test(k))return x.replace(/^\+/,'');if(k==='D'&&ty!=='ROW')return x.replace(/^\+/,'');return sv(x)};
const patdefSpec={t:'PATTERN DEF – vzor bodov',help:'Definuje body; obrábací cyklus (napr. 200) sa na nich vykoná blokom CYCL CALL PAT. Platí len pre os nástroja Z.',
  f:v=>{const ty=v.ty||'CIRC';const f=[SEG('ty','Typ vzoru',PTY,{h:PHELP[ty]})];
    if(ty==='POS'){f.push(SEG('cnt','Počet bodov',[1,2,3,4,5,6,7,8,9].map(k=>[String(k),String(k)])));const c=+(v.cnt||2);for(let k=1;k<=c;k++){f.push(N('X'+k,'X'+k),N('Y'+k,'Y'+k))}f.push(N('Z','Z',{h:PLAB.Z[1]}))}
    else PF[ty].forEach(k=>f.push(N(k,PLAB[k][0],{h:PLAB[k][1]})));return f},
  b:v=>{const ty=v.ty||'CIRC';let it=[];
    if(ty==='POS'){const c=+(v.cnt||2);for(let k=1;k<=c;k++)it.push('POS'+k+'( X'+pnum('X',v['X'+k])+' Y'+pnum('Y',v['Y'+k])+' Z'+pnum('Z',v.Z)+' )')}
    else it.push(ty+'1( '+PF[ty].map(k=>k+pnum(k,v[k],ty)).join(' ')+' )');
    return['PATTERN DEF\n'+it.join('\n')]}};
function patVals(n){if(!n.items.length||n.bad.length)return null;const ty=n.items[0].k;if(n.items.some(x=>x.k!==ty))return null;if(ty!=='POS'&&n.items.length>1)return null;
  if(n.items.some(x=>Object.values(x.a).some(a=>a.inc)))return null;const v={ty};const s=a=>a?String(a.v).replace(/^\+/,''):'';
  if(ty==='POS'){if(n.items.length>9)return null;v.cnt=String(n.items.length);n.items.forEach((x,k)=>{v['X'+(k+1)]=s(x.a.X);v['Y'+(k+1)]=s(x.a.Y)});v.Z=s(n.items[0].a.Z)||'0'}
  else PF[ty].forEach(k=>v[k]=s(n.items[0].a[k]));return v}
const selpatSpec={t:'SEL PATTERN – tabuľka bodov',help:'Vyberie tabuľku bodov (.PNT). Ak nie je v rovnakom adresári ako program, zadajte celú cestu (TNC:\\...\\NAZOV.PNT).',
  f:v=>[{k:'pnl',t:'pnlist'},T('file','Súbor tabuľky',{h:'napr. DIERY.PNT alebo TNC:\\nc_prog\\DIERY.PNT',up:false})],
  b:v=>{let f=String(v.file||'').trim().replace(/"/g,'');if(!f)return null;if(!/\.PNT$/i.test(f))f+='.PNT';return['SEL PATTERN "'+f+'"']}};
const ccallPatSpec={t:'CYCL CALL PAT – volanie na vzore',help:'Vykoná naposledy definovaný obrábací cyklus na všetkých bodoch posledného PATTERN DEF. Medzi bodmi odíde na bezpečnú výšku (Q204).',f:[FD,MM],b:v=>[pathStr('CYCL CALL PAT',v,['F','M'])]};
const ccallPosSpec={t:'CYCL CALL POS – volanie na pozícii',help:'Presun na zadanú polohu a zavolanie cyklu.',f:[Cf('X'),Cf('Y'),Cf('Z'),FD,MM],b:v=>[pathStr('CYCL CALL POS',v,['X','Y','Z','F','M'])]};
const lblSpec={t:'LBL – návestie',help:'Začiatok podprogramu alebo časti programu. LBL 0 = koniec podprogramu.',f:[T('L','Číslo / názov')],b:v=>{const l=String(v.L||'').trim();if(!l)return null;return['LBL '+(/^\d+$/.test(l)?l:'"'+l.replace(/"/g,'')+'"')]}};
const callSpec={t:'CALL LBL – volanie',help:'Bez REP: zavolá podprogram (končí LBL 0). S REP n: zopakuje časť programu od LBL n-krát.',f:[T('L','Návestie'),N('REP','Opakovania REP')],
  b:v=>{const l=String(v.L||'').trim();if(!l)return null;const s='CALL LBL '+(/^\d+$/.test(l)?l:'"'+l.replace(/"/g,'')+'"');return[v.REP&&+v.REP>0?s+' REP'+(+v.REP):s]}};
const qSpec={t:'Q-parameter – vzorec',help:'Priradenie hodnoty alebo vzorca. Funkcie: SIN COS TAN SQRT SQ ABS INT PI…, uhly v stupňoch.',f:[T('Q','Parameter',{h:'napr. Q1, QL5, QR10'}),T('E','Výraz',{h:'napr. 5, Q2*2+10, SIN(30)*Q5'})],
  b:v=>{let q=String(v.Q||'').trim().toUpperCase();if(/^\d+$/.test(q))q='Q'+q;if(!/^Q[LR]?\d+$/.test(q)||!String(v.E||'').trim())return null;return[q+' = '+String(v.E).trim().toUpperCase()]},
  check:v=>{try{evalExpr(v.E,{});return null}catch(e){return 'Výraz: '+e.message}}};
const fnSpec={t:'FN 9–12 – podmienený skok',f:[SEG('fn','Podmienka',[['9','= (EQU)'],['10','≠ (NE)'],['11','> (GT)'],['12','< (LT)']]),T('A','Hodnota 1',{h:'napr. Q1'}),T('B','Hodnota 2',{h:'napr. 10 alebo Q2'}),T('L','Skoč na LBL')],
  b:v=>{const op={9:'EQU',10:'NE',11:'GT',12:'LT'}[v.fn];if(!v.A||!v.B||!v.L)return null;return['FN '+v.fn+': IF '+sv(v.A).toUpperCase()+' '+op+' '+sv(v.B).toUpperCase()+' GOTO LBL '+String(v.L).trim()]}};
const cmtSpec={t:'; Komentár',f:[T('C','Text',{up:false})],b:v=>v.C?['; '+v.C]:null};
const headSpec={t:'* Nadpis sekcie',f:[T('C','Text')],b:v=>v.C?['* - '+String(v.C).toUpperCase()]:null};
const stopSpec={t:'STOP – zastavenie programu',f:[MM],b:v=>[pathStr('STOP',v,['M'])]};
const rawSpec={t:'Blok – priamy zápis',help:'Zapíšte blok v syntaxi Klartext bez čísla bloku. Parametre cyklu na samostatných riadkoch.',noDel:false,f:[{k:'RAW',t:'area',lab:'Text bloku'}],
  b:v=>{const t=String(v.RAW||'').replace(/\r/g,'').split('\n').map(s=>s.trim().replace(/\s*~$/,'')).filter(Boolean);if(!t.length)return null;
    const out=[];for(const l of t){if(/^Q\d+\s*=/.test(l)&&out.length&&/^CYCL DEF \d+(\s|$)/.test(out[out.length-1].split('\n')[0])&&!/^CYCL DEF \d+\./.test(out[out.length-1]))out[out.length-1]+='\n'+l;else out.push(l.replace(/^\d+\s+/,''))}return out}};
/* šablóny */
const gStart={t:'Šablóna – štart s nástrojom',help:'Vyvolá nástroj, odjazd do bezpečnej výšky a zapnutie vretena.',f:[{k:'tools',t:'tools'},T('T','Nástroj'),N('S','Otáčky S'),N('F','Posuv F'),N('ZS','Bezpečná výška Z'),SEG('M','Vreteno',[['3','M3'],['13','M13 (+chlad.)'],['4','M4']])],
  b:v=>{if(!v.T)return null;return[`TOOL CALL ${v.T} Z S${v.S||1000} F${v.F||300}`,`L Z${sv(v.ZS||'100')} R0 FMAX M${v.M||3}`]}};
const gEnd={t:'Šablóna – koniec programu',f:[N('ZS','Odjazd Z'),SEG('M','Koniec',[['30','M30'],['2','M2'],['5','M5 (len stop vretena)']])],b:v=>[`L Z${sv(v.ZS||'250')} R0 FMAX M${v.M||30}`]};
const gRect={t:'Šablóna – obdĺžniková kontúra',help:'Vygeneruje nábeh APPR LCT, kontúru s RL (súsledné frézovanie pri M3), zaoblenia rohov a odjazd DEP LCT. Nástroj musí byť vyvolaný vopred.',
  f:[SEG('side','Strana',[['out','vonkajšia'],['in','vnútorná']]),N('X0','Ľavý dolný roh X'),N('Y0','Ľavý dolný roh Y'),N('L','Dĺžka X'),N('W','Šírka Y'),N('RR','Zaoblenie rohov'),N('Z','Hĺbka Z'),N('ZS','Bezpečná výška Z'),N('FZ','Posuv zanorenia'),N('F','Posuv frézovania')],
  b:v=>{const x0=+v.X0||0,y0=+v.Y0||0,L=+v.L,W=+v.W,r=+v.RR||0,z=v.Z||'-5',zs=v.ZS||'50';if(!(L>0&&W>0))return null;
    const my=y0+W/2;const ar=Math.max(1,Math.min(8,L/6,W/6));const f=n=>sgn(n);const out=[];const rnd=()=>{if(r>0)out.push('RND R'+fnum(r))};
    if(v.side==='in'){const cx=x0+L/2;out.push(`L X${f(cx)} Y${f(my)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(x0)} Y${f(my)} R+${fnum(ar)} RL F${v.F||500}`);
      out.push(`L Y${f(y0)}`);rnd();out.push(`L X${f(x0+L)}`);rnd();out.push(`L Y${f(y0+W)}`);rnd();out.push(`L X${f(x0)}`);rnd();out.push(`L Y${f(my)}`,`DEP LCT X${f(cx)} Y${f(my)} R+${fnum(ar)} F${v.F||500}`)}
    else{const sx=x0-2*ar-10;out.push(`L X${f(sx)} Y${f(my-2*ar)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(x0)} Y${f(my)} R+${fnum(ar)} RL F${v.F||500}`);
      out.push(`L Y${f(y0+W)}`);rnd();out.push(`L X${f(x0+L)}`);rnd();out.push(`L Y${f(y0)}`);rnd();out.push(`L X${f(x0)}`);rnd();out.push(`L Y${f(my)}`,`DEP LCT X${f(sx)} Y${f(my+2*ar)} R+${fnum(ar)} F${v.F||500}`)}
    out.push(`L Z${sv(zs)} R0 FMAX`);return out}};
const gCirc={t:'Šablóna – kruhová kontúra',help:'Kruh okolo CC s nábehom APPR LCT a odjazdom DEP LCT, korekcia RL (súsledne pri M3).',
  f:[SEG('side','Strana',[['out','vonkajšia (čap)'],['in','vnútorná (diera)']]),N('CX','Stred X'),N('CY','Stred Y'),N('D','Priemer'),N('Z','Hĺbka Z'),N('ZS','Bezpečná výška Z'),N('FZ','Posuv zanorenia'),N('F','Posuv frézovania')],
  b:v=>{const cx=+v.CX||0,cy=+v.CY||0,D=+v.D;if(!(D>0))return null;const r=D/2;const f=n=>sgn(n);const zs=v.ZS||'50',z=v.Z||'-5';const out=[`CC X${f(cx)} Y${f(cy)}`];
    if(v.side==='in'){const ar=Math.max(0.5,Math.min(5,r/3));out.push(`L X${f(cx)} Y${f(cy)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(cx-r)} Y${f(cy)} R+${fnum(ar)} RL F${v.F||500}`,`C X${f(cx-r)} Y${f(cy)} DR+`,`DEP LCT X${f(cx)} Y${f(cy)} R+${fnum(ar)} F${v.F||500}`)}
    else{const ar=Math.max(2,Math.min(10,r/2));const sx=cx-r-2*ar-10;out.push(`L X${f(sx)} Y${f(cy-2*ar)} R0 FMAX`,`L Z${sv(zs)} R0 FMAX`,`L Z+2 R0 FMAX`,`L Z${sv(z)} R0 F${v.FZ||200}`,`APPR LCT X${f(cx-r)} Y${f(cy)} R+${fnum(ar)} RL F${v.F||500}`,`C X${f(cx-r)} Y${f(cy)} DR-`,`DEP LCT X${f(sx)} Y${f(cy+2*ar)} R+${fnum(ar)} F${v.F||500}`)}
    out.push(`L Z${sv(zs)} R0 FMAX`);return out}};

function keyAction(k){
  if(k==='tools'){openTools();return}
  if(k==='pnts'){openPnts();return}
  if(PATHF[k]){openForm(pathSpec(k),Object.assign({},PATHF[k].d?JSON.parse(JSON.stringify(PATHF[k].d)):{}));return}
  if(k==='APPR'||k==='DEP'){openForm(apprSpec(k),{mode:'LCT',R:'RL'});return}
  if(k.startsWith('cyc')){const nr=+k.slice(3);if(CY[nr])openForm(cycSpec(nr),cycDefaults(nr));else openForm(oldSpec(nr),nr===11?{SCL:'1'}:{});return}
  const map={tcall:[toolSpec(),{ax:'Z'}],tdef:[tdefSpec,{}],blk:[blkSpec,{ax:'Z',X1:{v:'0'},Y1:{v:'0'},Z1:{v:'-40'},X2:{v:'100'},Y2:{v:'100'},Z2:{v:'0'}}],stop:[stopSpec,{}],
    ccall:[ccallSpec,{}],ccallpos:[ccallPosSpec,{F:'MAX'}],selpat:[selpatSpec,{file:Object.keys(st.pnts||{})[0]?Object.keys(st.pnts)[0]+'.PNT':''}],patdef:[patdefSpec,{ty:'CIRC',X:'50',Y:'50',D:'60',START:'0',STEP:'30',NUM:'6',Z:'0',DX:'10',DY:'10',NUMX:'3',NUMY:'2',ROT:'0',ROTX:'0',ROTY:'0',cnt:'2',X1:'10',Y1:'10',X2:'30',Y2:'10'}],ccallpat:[ccallPatSpec,{F:'MAX'}],trans:[transSpec,{mode:'AXIS'}],plane:[planeSpec,{mode:'SPATIAL',pos:'TURN'}],lbl:[lblSpec,{L:String(nextLbl())}],call:[callSpec,{}],
    qset:[qSpec,{}],fnj:[fnSpec,{fn:'9'}],cmt:[cmtSpec,{}],head:[headSpec,{}],raw:[rawSpec,{}],
    gStart:[gStart,{ZS:'100',M:'3',S:'3000',F:'500'}],gEnd:[gEnd,{ZS:'250',M:'30'}],gRect:[gRect,{side:'out',X0:'0',Y0:'0',L:'100',W:'60',RR:'5',Z:'-5',ZS:'50',FZ:'200',F:'500'}],gCirc:[gCirc,{side:'in',CX:'50',CY:'50',D:'40',Z:'-5',ZS:'50',FZ:'150',F:'400'}]};
  const m=map[k];if(m)openForm(m[0],m[1])}
function nextLbl(){let mx=0;for(const b of blocks()){const n=parse(b);if(n.t==='lbl'&&/^\d+$/.test(n.lbl))mx=Math.max(mx,+n.lbl)}return mx+1}
function editBlock(i){
  const b=blocks();if(i<0||i>=b.length)return;const n=parse(b[i]);
  const one={a:i,n:1};
  if(n.t==='begin'){openPgmProps();return}
  if(n.t==='end'){toast('END PGM sa upravuje automaticky podľa BEGIN PGM');return}
  if(n.t==='path'&&PATHF[n.kw]&&!n.extra.length&&!hasOther(n)){openForm(pathSpec(n.kw),tokPathVals(n),one);return}
  if(n.t==='appr'&&AMODES[n.kw][n.mode]&&!n.extra.length){const v=tokPathVals(n);v.mode=n.mode;openForm(apprSpec(n.kw),v,one);return}
  if(n.t==='tcall'&&!n.extra.length&&!n.DR2){openForm(toolSpec(),tcallVals(n),one);return}
  if(n.t==='tdef'){openForm(tdefSpec,{T:n.tool,L:n.L,R:n.R,R2:n.R2},one);return}
  if(n.t==='blk1'||n.t==='blk2'){const a=n.t==='blk1'?i:i-1;const n1=parse(b[a]||''),n2=parse(b[a+1]||'');if(n1.t==='blk1'&&n2.t==='blk2'){openForm(blkSpec,blkVals(n1,n2),{a,n:2});return}}
  if(n.t==='cycdef'&&CY[n.n]&&(CY[n.n].g==='probe')===!!n.probe&&Object.keys(n.q).every(q=>CY[n.n].q.map(qKey).includes(q))){openForm(cycSpec(n.n),cycVals(n),one);return}
  if(n.t==='oldcyc'&&OLD[n.n]){const g=oldGroup(i);if(g){openForm(oldSpec(g.nr),oldVals(g),{a:g.a,n:g.n});return}}
  if(n.t==='ccall'&&!n.extra.length){openForm(ccallSpec,tokPathVals(n),one);return}
  if(n.t==='ccallpos'&&!n.extra.length){openForm(ccallPosSpec,tokPathVals(n),one);return}
  if(n.t==='ccallpat'&&!n.extra.length){openForm(ccallPatSpec,tokPathVals(n),one);return}
  if(n.t==='selpat'){openForm(selpatSpec,{file:n.file},one);return}
  if(n.t==='patdef'){const v=patVals(n);if(v){openForm(patdefSpec,v,one);return}}
  if(n.t==='lbl'){openForm(lblSpec,{L:n.lbl},one);return}
  if(n.t==='call'){openForm(callSpec,{L:n.lbl,REP:n.rep||''},one);return}
  if(n.t==='qset'){openForm(qSpec,{Q:n.q,E:n.expr},one);return}
  if(n.t==='comment'){openForm(cmtSpec,{C:b[i].replace(/^\s*;\s?/,'')},one);return}
  if(n.t==='head'){openForm(headSpec,{C:b[i].replace(/^\s*\*\s*-?\s*/,'')},one);return}
  if(n.t==='stop'&&!n.extra.length){openForm(stopSpec,tokPathVals(n),one);return}
  openForm(rawSpec,{RAW:b[i]},one)}
function hasOther(n){return Object.keys(n.c||{}).some(a=>!['X','Y','Z','PR','PA'].includes(a))}

/* ================= vlastnosti programu, programy, nástroje, menu ================= */
function sheetSimple(title,html,foot){F=null;$('shT').textContent=title;$('shB').innerHTML=html;$('shF').innerHTML=foot||'';$('shF').hidden=!foot;showSheet()}
function showSheet(){$('shF').hidden=false;$('scrim').classList.add('on')}
function hideSheet(){$('scrim').classList.remove('on');F=null;sheetCb=null}
let sheetCb=null;
function openPgmProps(){
  const p=cur();
  sheetSimple('Vlastnosti programu',`<div class="fl"><div class="f"><label for="pName">Názov</label><div class="iw"><input id="pName" autocapitalize="characters" value="${esc(p.name)}"></div><div class="h">Písmená A–Z, číslice, _ a - (bez medzier)</div></div>
   <div class="f"><label>Jednotky</label><div class="chips" role="group"><button data-unit="MM" aria-pressed="${p.unit==='MM'}">MM</button><button data-unit="INCH" aria-pressed="${p.unit==='INCH'}">INCH</button></div></div></div>`,
   `<div class="btns"><button class="btn" data-close>Zrušiť</button><button class="btn pri" id="pSave">Uložiť</button></div>`);
  let unit=p.unit;
  sheetCb=e=>{const u=e.target.closest('[data-unit]');if(u){unit=u.dataset.unit;$('shB').querySelectorAll('[data-unit]').forEach(x=>x.setAttribute('aria-pressed',x===u))}
    if(e.target.id==='pSave'){const nm=cleanName($('pName').value);if(!nm){toast('Zadajte platný názov');return}const b=blocks().slice();b[0]='BEGIN PGM '+nm+' '+unit;const l=b.length-1;if(parse(b[l]).t==='end')b[l]='END PGM '+nm+' '+unit;hideSheet();commit(b,sel)}}}
const cleanName=s=>String(s||'').trim().toUpperCase().replace(/\s+/g,'_').replace(/[^A-Z0-9_\-]/g,'').slice(0,32);
EXAMPLES.TEST_VSETKO={"d":"test aplikácie – takmer všetky cykly 2xx/4xx/14xx, SL, 3D ťah, transformácie, Q-slučky, 46 nástrojov (len simulácia)","tools":[{"t":"1","name":"FREZA D12","r":"6","l":"75"},{"t":"2","name":"FREZA D8","r":"4","l":"75"},{"t":"3","name":"VRTAK 8.5","r":"4.25","l":"75"},{"t":"4","name":"NAVRTAVAK 90","r":"5","l":"75","a":"90"},{"t":"5","name":"ZAVITNIK M10","r":"5","l":"75"},{"t":"6","name":"GULOVA FREZA D10","r":"5","l":"75","r2":"5"},{"t":"7","name":"CELNA_FREZA_D63","r":"31.5","l":"90"},{"t":"8","name":"TORICKA_D16_R2","r":"8","l":"75","r2":"2"},{"t":"9","name":"CENTER_D16","r":"8","l":"75"},{"t":"10","name":"DRILL_D17_5","r":"8.75","l":"75"},{"t":"11","name":"VRTAK_D6_8","r":"3.4","l":"60","a":"118"},{"t":"12","name":"TAP_M20","r":"10","l":"90"},{"t":"13","name":"CSINK_D24_90","r":"12","l":"90","a":"90"},{"t":"14","name":"FREZA_D3","r":"1.5","l":"60"},{"t":"15","name":"HRUBOVACIA_D25","r":"12.5","l":"90"},{"t":"16","name":"VRTAK_D10_2","r":"5.1","l":"75","a":"118"},{"t":"17","name":"VRTAK_D5","r":"2.5","l":"60","a":"118"},{"t":"18","name":"ZAVITNIK_M8","r":"4","l":"75"},{"t":"19","name":"ZAVITNIK_M12","r":"6","l":"75"},{"t":"20","name":"ZAVIT_FREZA_D8","r":"4","l":"75"},{"t":"21","name":"VYSTRUZNIK_D10H7","r":"5","l":"75"},{"t":"22","name":"END_D20","r":"10","l":"90"},{"t":"23","name":"VRTAK_D9_8","r":"4.9","l":"75","a":"118"},{"t":"24","name":"VYVRTAVACIA_D30","r":"15","l":"90"},{"t":"25","name":"SPATNY_ZAHLBOVAC_D24","r":"12","l":"90"},{"t":"26","name":"SKOS_FREZA_D16_90","r":"8","l":"75","a":"90"},{"t":"27","name":"GRAVIR_HROT_60","r":"0.5","l":"60","a":"60"},{"t":"28","name":"DELOVY_VRTAK_D8","r":"4","l":"75","a":"140"},{"t":"29","name":"VRTAK_D14","r":"7","l":"75","a":"118"},{"t":"30","name":"ZAVITNIK_M16","r":"8","l":"75"},{"t":"31","name":"GULOVA_D6","r":"3","l":"60","r2":"3"},{"t":"32","name":"GULOVA_D20","r":"10","l":"90","r2":"10"},{"t":"33","name":"FREZA_D16_DOKONC","r":"8","l":"75"},{"t":"34","name":"FREZA_D10_TROCH","r":"5","l":"75"},{"t":"36","name":"ZAVIT_FREZA_VONK_D12","r":"6","l":"75"},{"t":"37","name":"TORICKA_D25_R5","r":"12.5","l":"90","r2":"5"},{"t":"38","name":"VRTAK_D8","r":"4","l":"75","a":"118"},{"t":"39","name":"CELNA_FREZA_D50_R08","r":"25","l":"90","r2":"0.8"},{"t":"42","name":"VRTAK_D3_3","r":"1.65","l":"60","a":"118"},{"t":"43","name":"ZAVITNIK_M4","r":"2","l":"60"},{"t":"44","name":"VRTAK_D4_2","r":"2.1","l":"60","a":"118"},{"t":"45","name":"ZAVITNIK_M5","r":"2.5","l":"60"},{"t":"46","name":"ZAVITNIK_M6","r":"3","l":"60"},{"t":"47","name":"VRT_ZAV_FREZA_M8","r":"3.2","l":"60"},{"t":"99","name":"SONDA TS","r":"2","l":"60"}],"txt":"0 BEGIN PGM TEST_VSETKO MM\n1 BLK FORM 0.1 Z X+0 Y+0 Z-60\n2 BLK FORM 0.2 X+720 Y+400 Z+3\n3 ; TESTOVACI PROGRAM - VSETKY CYKLY A POHYBY - LEN NA SIMULACIU, NIE NA VYROBU\n4 ; MATERIAL ALMGSI1 (EN AW-6082) 720x400x60, PRIDAVOK 3 MM NA HORNEJ PLOCHE\n5 ; X0 Y0 = LAVY DOLNY ROH, Z0 = HOTOVA HORNA PLOCHA\n6 ; Q90=1 SNIMANIE ZAP / Q91=1 5-OSE PLANE+TCPM / Q92=1 CALL PGM (STANDARDNE VYP)\n7 Q90 = 1\n8 Q91 = 0\n9 Q92 = 0\n10 * - 0 NASTROJE (TOOL DEF L R R2) - PRE SIMULACIU; NA STROJI MUSIA BYT V TOOL.T\n11 TOOL DEF \"CELNA_FREZA_D63\" L+90 R+31.5 ; VOLANIE MENOM = T7\n12 TOOL DEF 1 L+75 R+6 ; FREZA D12\n13 TOOL DEF 2 L+75 R+4 ; FREZA D8\n14 TOOL DEF 3 L+75 R+4.25 ; VRTAK 8.5\n15 TOOL DEF 4 L+75 R+5 ; NAVRTAVAK 90 HROT 90\n16 TOOL DEF 5 L+75 R+5 ; ZAVITNIK M10\n17 TOOL DEF 6 L+75 R+5 R2+5 ; GULOVA FREZA D10\n18 TOOL DEF 7 L+90 R+31.5 ; CELNA_FREZA_D63\n19 TOOL DEF 8 L+75 R+8 R2+2 ; TORICKA_D16_R2\n20 TOOL DEF 9 L+75 R+8 ; CENTER_D16\n21 TOOL DEF 10 L+75 R+8.75 ; DRILL_D17_5\n22 TOOL DEF 11 L+60 R+3.4 ; VRTAK_D6_8 HROT 118\n23 TOOL DEF 12 L+90 R+10 ; TAP_M20\n24 TOOL DEF 13 L+90 R+12 ; CSINK_D24_90 HROT 90\n25 TOOL DEF 14 L+60 R+1.5 ; FREZA_D3\n26 TOOL DEF 15 L+90 R+12.5 ; HRUBOVACIA_D25\n27 TOOL DEF 16 L+75 R+5.1 ; VRTAK_D10_2 HROT 118\n28 TOOL DEF 17 L+60 R+2.5 ; VRTAK_D5 HROT 118\n29 TOOL DEF 18 L+75 R+4 ; ZAVITNIK_M8\n30 TOOL DEF 19 L+75 R+6 ; ZAVITNIK_M12\n31 TOOL DEF 20 L+75 R+4 ; ZAVIT_FREZA_D8\n32 TOOL DEF 21 L+75 R+5 ; VYSTRUZNIK_D10H7\n33 TOOL DEF 22 L+90 R+10 ; END_D20\n34 TOOL DEF 23 L+75 R+4.9 ; VRTAK_D9_8 HROT 118\n35 TOOL DEF 24 L+90 R+15 ; VYVRTAVACIA_D30\n36 TOOL DEF 25 L+90 R+12 ; SPATNY_ZAHLBOVAC_D24\n37 TOOL DEF 26 L+75 R+8 ; SKOS_FREZA_D16_90 HROT 90\n38 TOOL DEF 27 L+60 R+0.5 ; GRAVIR_HROT_60 HROT 60\n39 TOOL DEF 28 L+75 R+4 ; DELOVY_VRTAK_D8 HROT 140\n40 TOOL DEF 29 L+75 R+7 ; VRTAK_D14 HROT 118\n41 TOOL DEF 30 L+75 R+8 ; ZAVITNIK_M16\n42 TOOL DEF 31 L+60 R+3 R2+3 ; GULOVA_D6\n43 TOOL DEF 32 L+90 R+10 R2+10 ; GULOVA_D20\n44 TOOL DEF 33 L+75 R+8 ; FREZA_D16_DOKONC\n45 TOOL DEF 34 L+75 R+5 ; FREZA_D10_TROCH\n46 TOOL DEF 36 L+75 R+6 ; ZAVIT_FREZA_VONK_D12\n47 TOOL DEF 37 L+90 R+12.5 R2+5 ; TORICKA_D25_R5\n48 TOOL DEF 38 L+75 R+4 ; VRTAK_D8 HROT 118\n49 TOOL DEF 39 L+90 R+25 R2+0.8 ; CELNA_FREZA_D50_R08\n50 TOOL DEF 42 L+60 R+1.65 ; VRTAK_D3_3 HROT 118\n51 TOOL DEF 43 L+60 R+2 ; ZAVITNIK_M4\n52 TOOL DEF 44 L+60 R+2.1 ; VRTAK_D4_2 HROT 118\n53 TOOL DEF 45 L+60 R+2.5 ; ZAVITNIK_M5\n54 TOOL DEF 46 L+60 R+3 ; ZAVITNIK_M6\n55 TOOL DEF 47 L+60 R+3.2 ; VRT_ZAV_FREZA_M8\n56 TOOL DEF 99 L+60 R+2 ; SONDA TS\n57 * - Q-PARAMETRE: FN 0-8, FN 13, VZORCE\n58 FN 0: Q60 = +35\n59 FN 1: Q61 = +Q60 + +5\n60 FN 2: Q62 = +Q61 - +10\n61 FN 3: Q63 = +Q60 * +2\n62 FN 4: Q64 = +Q63 DIV +2\n63 FN 5: Q65 = SQRT +Q63\n64 FN 6: Q66 = SIN +30\n65 FN 7: Q67 = COS +60\n66 FN 8: Q68 = +3 LEN +4\n67 FN 13: Q69 = +1 ANG +1\n68 Q70 = ( Q68 + Q69 / 9 ) * 2 - SQ ( 2 )\n69 * - 1 SNIMANIE SUROVEHO KUSA - PRESET DO RIADKU 99\n70 FN 9: IF +Q90 EQU +0 GOTO LBL 91\n71 TOOL CALL 99 Z\n72 L Z+100 R0 FMAX\n73 L X+360 Y+200 R0 FMAX\n74 TCH PROBE 417 PRESET IN TS AXIS ~\n    Q263=+360     ;1ST POINT 1ST AXIS ~\n    Q264=+200     ;1ST POINT 2ND AXIS ~\n    Q294=+3       ;1ST POINT 3RD AXIS ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q305=+99      ;NUMBER IN TABLE ~\n    Q333=+3       ;PRESET ~\n    Q303=+1       ;MEAS. VALUE TRANSFER\n75 TCH PROBE 411 PRESET OUTS. RECTAN ~\n    Q321=+360     ;CENTER IN 1ST AXIS ~\n    Q322=+200     ;CENTER IN 2ND AXIS ~\n    Q323=+720     ;FIRST SIDE LENGTH ~\n    Q324=+400     ;2ND SIDE LENGTH ~\n    Q261=-5       ;MEASURING HEIGHT ~\n    Q320=+10      ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q305=+99      ;NUMBER IN TABLE ~\n    Q331=+360     ;PRESET ~\n    Q332=+200     ;PRESET ~\n    Q303=+1       ;MEAS. VALUE TRANSFER ~\n    Q381=+0       ;PROBE IN TS AXIS ~\n    Q382=+0       ;1ST CO. FOR TS AXIS ~\n    Q383=+0       ;2ND CO. FOR TS AXIS ~\n    Q384=+0       ;3RD CO. FOR TS AXIS ~\n    Q333=+0       ;PRESET\n76 TCH PROBE 400 BASIC ROTATION ~\n    Q263=+100     ;1ST POINT 1ST AXIS ~\n    Q264=+0       ;1ST POINT 2ND AXIS ~\n    Q265=+600     ;2ND POINT 1ST AXIS ~\n    Q266=+0       ;2ND PNT IN 2ND AXIS ~\n    Q272=+2       ;MEASURING AXIS ~\n    Q267=+1       ;TRAVERSE DIRECTION ~\n    Q261=-5       ;MEASURING HEIGHT ~\n    Q320=+10      ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q307=+0       ;PRESET ROTATION ANG. ~\n    Q305=+99      ;NUMBER IN TABLE\n77 TCH PROBE 1410 PROBING ON EDGE ~\n    Q1100=+150    ;1ST POINT REF AXIS ~\n    Q1101=+0      ;1ST POINT MINOR AXIS ~\n    Q1102=-5      ;1ST POINT TOOL AXIS ~\n    Q1103=+550    ;2ND POINT REF AXIS ~\n    Q1104=+0      ;2ND POINT MINOR AXIS ~\n    Q1105=-5      ;2ND POINT TOOL AXIS ~\n    Q372=+2       ;PROBING DIRECTION ~\n    Q320=+10      ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+2      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1126=+0      ;ALIGN ROTARY AXIS ~\n    Q1120=+0      ;TRANSER POSITION ~\n    Q1121=+0      ;CONFIRM ROTATION\n78 TCH PROBE 1416 INTERSECTION PROBING ~\n    Q1100=+0      ;1ST POINT REF AXIS ~\n    Q1101=+0      ;1ST POINT MINOR AXIS ~\n    Q1102=-5      ;1ST POINT TOOL AXIS ~\n    QS400=\"0\"     ;TOLERANCE ~\n    Q1130=+0      ;NOMINAL ANGLE, 1ST LINE ~\n    Q1131=+1      ;PROBE DIRECTION, 1ST LINE ~\n    Q1132=+20     ;FIRST DISTANCE, 1ST LINE ~\n    Q1133=+80     ;SECOND DISTANCE, 1ST LINE ~\n    QS401=\"0\"     ;TOLERANZ 2 ~\n    Q1134=+90     ;NOMINAL ANGLE, 2ND LINE ~\n    Q1135=-1      ;PROBE DIRECTION, 2ND LINE ~\n    Q1136=+20     ;FIRST DISTANCE, 2ND LINE ~\n    Q1137=+80     ;SECOND DISTANCE, 2ND LINE ~\n    Q1139=+3      ;OBJECT PLANE ~\n    Q320=+10      ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+2      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1126=+0      ;ALIGN ROTARY AXIS ~\n    Q1120=+0      ;TRANSER POSITION ~\n    Q1121=+0      ;CONFIRM ROTATION\n79 TCH PROBE 1420 PROBING IN PLANE ~\n    Q1100=+100    ;1ST POINT REF AXIS ~\n    Q1101=+100    ;1ST POINT MINOR AXIS ~\n    Q1102=+3      ;1ST POINT TOOL AXIS ~\n    Q1103=+600    ;2ND POINT REF AXIS ~\n    Q1104=+100    ;2ND POINT MINOR AXIS ~\n    Q1105=+3      ;2ND POINT TOOL AXIS ~\n    Q1106=+360    ;3RD POINT REF AXIS ~\n    Q1107=+330    ;3RD POINT MINOR AXIS ~\n    Q1108=+3      ;3RD POINT TOOL AXIS ~\n    Q372=-3       ;PROBING DIRECTION ~\n    Q320=+5       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+2      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1126=+0      ;ALIGN ROTARY AXIS ~\n    Q1120=+0      ;TRANSER POSITION ~\n    Q1121=+0      ;CONFIRM ROTATION\n80 TCH PROBE 1400 POSITION PROBING ~\n    Q1100=+0      ;1ST POINT REF AXIS ~\n    Q1101=+200    ;1ST POINT MINOR AXIS ~\n    Q1102=-5      ;1ST POINT TOOL AXIS ~\n    Q372=+1       ;PROBING DIRECTION ~\n    Q320=+10      ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+1      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1120=+0      ;TRANSER POSITION\n81 CYCL DEF 247 PRESETTING ~\n    Q339=+99      ;PRESET NUMBER\n82 LBL 91\n83 * - 2 HORNA PLOCHA: 232 HRUBO, 230 RIADKOVANIE, 233 NACISTO\n84 TOOL CALL 39 Z S1900 F2200\n85 L Z+100 R0 FMAX M3 M8\n86 CYCL DEF 232 FACE MILLING ~\n    Q389=+0       ;STRATEGY ~\n    Q225=+0       ;STARTNG PNT 1ST AXIS ~\n    Q226=+0       ;STARTNG PNT 2ND AXIS ~\n    Q227=+3       ;STARTNG PNT 3RD AXIS ~\n    Q386=+1       ;END POINT 3RD AXIS ~\n    Q218=+720     ;FIRST SIDE LENGTH ~\n    Q219=+400     ;2ND SIDE LENGTH ~\n    Q202=+2       ;MAX. PLUNGING DEPTH ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q370=+0.8     ;MAX. OVERLAP ~\n    Q207=+2200    ;FEED RATE MILLING ~\n    Q385=+2200    ;FINISHING FEED RATE ~\n    Q253=+3000    ;F PRE-POSITIONING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q357=+5       ;CLEARANCE TO SIDE ~\n    Q204=+50      ;2ND SET-UP CLEARANCE\n87 L X+0 Y+0 R0 FMAX\n88 CYCL CALL\n89 L Z+100 R0 FMAX M9\n90 TOOL CALL 7 Z S1500 F1800\n91 L Z+100 R0 FMAX M3 M8\n92 CYCL DEF 230 MULTIPASS MILLING ~\n    Q225=-35      ;STARTNG PNT 1ST AXIS ~\n    Q226=-20      ;STARTNG PNT 2ND AXIS ~\n    Q227=+0.5     ;STARTNG PNT 3RD AXIS ~\n    Q218=+790     ;FIRST SIDE LENGTH ~\n    Q219=+440     ;2ND SIDE LENGTH ~\n    Q240=+10      ;NUMBER OF CUTS ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q207=+1800    ;FEED RATE MILLING ~\n    Q209=+1000    ;STEPOVER FEED RATE ~\n    Q200=+2       ;SET-UP CLEARANCE\n93 L X-35 Y-20 R0 FMAX\n94 CYCL CALL\n95 TOOL CALL \"CELNA_FREZA_D63\" Z S1500 F1500\n96 L Z+100 R0 FMAX M3 M8\n97 CYCL DEF 233 FACE MILLING ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q389=+2       ;MILLING STRATEGY ~\n    Q350=+1       ;MILLING DIRECTION ~\n    Q218=+720     ;FIRST SIDE LENGTH ~\n    Q219=+400     ;2ND SIDE LENGTH ~\n    Q227=+0.5     ;STARTNG PNT 3RD AXIS ~\n    Q386=+0       ;END POINT 3RD AXIS ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q202=+0.5     ;MAX. PLUNGING DEPTH ~\n    Q370=+0.8     ;TOOL PATH OVERLAP ~\n    Q207=+1500    ;FEED RATE MILLING ~\n    Q385=+1200    ;FINISHING FEED RATE ~\n    Q253=+3000    ;F PRE-POSITIONING ~\n    Q357=+5       ;CLEARANCE TO SIDE ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q204=+50      ;2ND SET-UP CLEARANCE ~\n    Q347=+0       ;1ST LIMIT ~\n    Q348=+0       ;2ND LIMIT ~\n    Q349=+0       ;3RD LIMIT ~\n    Q220=+0       ;CORNER RADIUS ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q367=+0       ;SURFACE POSITION\n98 L X+0 Y+0 R0 FMAX\n99 CYCL CALL\n100 L Z+100 R0 FMAX M9\n101 L Z+150 R0 FMAX M1\n102 * - 3 OBVOD Z-10: CYKLUS 25 HRUBO, DOKONCENIE APPR/DEP S DR\n103 TOOL CALL 15 Z S3800 F2500\n104 L Z+100 R0 FMAX M3 M8\n105 CYCL DEF 14.0 CONTOUR\n106 CYCL DEF 14.1 CONTOUR LABEL10\n107 CYCL DEF 270 CONTOUR TRAIN DATA ~\n    Q390=+1       ;TYPE OF APPROACH ~\n    Q391=+1       ;RADIUS COMPENSATION ~\n    Q392=+10      ;RADIUS ~\n    Q393=+90      ;CENTER ANGLE ~\n    Q394=+0       ;DISTANCE\n108 CYCL DEF 25 CONTOUR TRAIN ~\n    Q1=-10        ;MILLING DEPTH ~\n    Q3=+0.5       ;ALLOWANCE FOR SIDE ~\n    Q5=+0         ;SURFACE COORDINATE ~\n    Q7=+50        ;CLEARANCE HEIGHT ~\n    Q10=+5        ;PLUNGING DEPTH ~\n    Q11=+300      ;FEED RATE FOR PLNGNG ~\n    Q12=+2500     ;FEED RATE F. ROUGHNG ~\n    Q15=+1        ;CLIMB OR UP-CUT ~\n    Q18=+0        ;COARSE ROUGHING TOOL ~\n    Q446=+0.01    ;RESIDUAL MATERIAL ~\n    Q447=+10      ;CONNECTION DISTANCE ~\n    Q448=+2       ;PATH EXTENSION\n109 CYCL CALL\n110 L Z+100 R0 FMAX M9\n111 TOOL CALL 33 Z S6000 F1500 DR+0.1\n112 L Z+100 R0 FMAX M3 M8\n113 CALL LBL 11\n114 TOOL CALL 33 Z S6000 F1500\n115 L Z+100 R0 FMAX M3 M8\n116 CALL LBL 11\n117 L Z+100 R0 FMAX M9\n118 * - 4 KAPSY 251/252, VYVRTAVANIE 208, DRAZKY 253/254, SKRUTKOVICA CP\n119 TOOL CALL 1 Z S8000 F1800\n120 L Z+100 R0 FMAX M3 M8\n121 CYCL DEF 251 RECTANGULAR POCKET ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q218=+70      ;FIRST SIDE LENGTH ~\n    Q219=+50      ;2ND SIDE LENGTH ~\n    Q220=+8       ;CORNER RADIUS ~\n    Q368=+0.2     ;ALLOWANCE FOR SIDE ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q367=+0       ;POCKET POSITION ~\n    Q207=+1800    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-12      ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q369=+0.1     ;ALLOWANCE FOR FLOOR ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q366=+1       ;PLUNGE ~\n    Q385=+1200    ;FINISHING FEED RATE ~\n    Q439=+0       ;FEED RATE REFERENCE\n122 L X+60 Y+330 R0 FMAX M99\n123 CYCL DEF 208 BORE MILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-25      ;DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q334=+1.5     ;PLUNGING DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q335=+29.6    ;NOMINAL DIAMETER ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q370=+0       ;TOOL PATH OVERLAP\n124 L X+440 Y+95 R0 FMAX M99\n125 CYCL DEF 256 RECTANGULAR STUD ~\n    Q218=+50      ;FIRST SIDE LENGTH ~\n    Q424=+70      ;WORKPC. BLANK SIDE 1 ~\n    Q219=+36      ;2ND SIDE LENGTH ~\n    Q425=+56      ;WORKPC. BLANK SIDE 2 ~\n    Q220=+6       ;CORNER RADIUS ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q367=+0       ;STUD POSITION ~\n    Q207=+1600    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-12      ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q206=+150     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q437=+0       ;APPROACH POSITION ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1200    ;FEED RATE FOR FINISHING\n126 L X+60 Y+200 R0 FMAX M99\n127 L Z+100 R0 FMAX M9\n128 TOOL CALL 22 Z S4500 F2200\n129 L Z+100 R0 FMAX M3 M8\n130 CYCL DEF 252 CIRCULAR POCKET ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q223=+60      ;CIRCLE DIAMETER ~\n    Q368=+0.2     ;ALLOWANCE FOR SIDE ~\n    Q207=+2200    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-15      ;DEPTH ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q369=+0.1     ;ALLOWANCE FOR FLOOR ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q366=+1       ;PLUNGE ~\n    Q385=+1500    ;FINISHING FEED RATE ~\n    Q439=+0       ;FEED RATE REFERENCE\n131 L X+180 Y+330 R0 FMAX M99\n132 L Z+100 R0 FMAX M9\n133 TOOL CALL 2 Z S11000 F1500\n134 L Z+100 R0 FMAX M3 M8\n135 CYCL DEF 253 SLOT MILLING ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q218=+80      ;SLOT LENGTH ~\n    Q219=+14      ;SLOT WIDTH ~\n    Q368=+0.2     ;ALLOWANCE FOR SIDE ~\n    Q374=+0       ;ANGLE OF ROTATION ~\n    Q367=+0       ;SLOT POSITION ~\n    Q207=+1500    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-8       ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q366=+2       ;PLUNGE ~\n    Q385=+1000    ;FINISHING FEED RATE ~\n    Q439=+0       ;FEED RATE REFERENCE\n136 L X+300 Y+345 R0 FMAX M99\n137 CYCL DEF 253 SLOT MILLING ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q218=+50      ;SLOT LENGTH ~\n    Q219=+10      ;SLOT WIDTH ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q374=+45      ;ANGLE OF ROTATION ~\n    Q367=+0       ;SLOT POSITION ~\n    Q207=+1500    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-6       ;DEPTH ~\n    Q202=+3       ;PLUNGING DEPTH ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q366=+2       ;PLUNGE ~\n    Q385=+1000    ;FINISHING FEED RATE ~\n    Q439=+0       ;FEED RATE REFERENCE\n138 L X+300 Y+305 R0 FMAX M99\n139 CYCL DEF 254 CIRCULAR SLOT ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q219=+10      ;SLOT WIDTH ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q375=+70      ;PITCH CIRCLE DIAMETR ~\n    Q367=+0       ;REF. SLOT POSITION ~\n    Q216=+420     ;CENTER IN 1ST AXIS ~\n    Q217=+330     ;CENTER IN 2ND AXIS ~\n    Q376=+30      ;STARTING ANGLE ~\n    Q248=+90      ;ANGULAR LENGTH ~\n    Q378=+120     ;STEPPING ANGLE ~\n    Q377=+3       ;NR OF REPETITIONS ~\n    Q207=+1500    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-6       ;DEPTH ~\n    Q202=+3       ;PLUNGING DEPTH ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q366=+2       ;PLUNGE ~\n    Q385=+1000    ;FINISHING FEED RATE ~\n    Q439=+0       ;FEED RATE REFERENCE\n140 L X+420 Y+330 R0 FMAX\n141 CYCL CALL\n142 ; SKRUTKOVICA D16 HLBKA 9 (CP + IZ)\n143 CC X+240 Y+270\n144 L X+244 Y+270 R0 FMAX\n145 L Z+5 R0 FMAX\n146 L Z+1 R0 F3000\n147 CP IPA+1800 IZ-10 DR+ R0 F800\n148 CP IPA+360 DR+ R0 F800\n149 L X+240 Y+270 R0 F800\n150 L Z+100 R0 FMAX\n151 * - 5 CAPY 257/258, VONKAJSI ZAVIT 267\n152 TOOL CALL 37 Z S3800 F2400\n153 L Z+100 R0 FMAX M3 M8\n154 CYCL DEF 257 CIRCULAR STUD ~\n    Q223=+39.8    ;FINISHED PART DIA. ~\n    Q222=+60      ;WORKPIECE BLANK DIA. ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q207=+2400    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-12      ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q206=+150     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q376=-1       ;STARTING ANGLE ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1500    ;FINISHING FEED RATE\n155 L X+180 Y+200 R0 FMAX M99\n156 L Z+100 R0 FMAX M9\n157 TOOL CALL 8 Z S6000 F2000\n158 L Z+100 R0 FMAX M3 M8\n159 CYCL DEF 258 POLYGON STUD ~\n    Q573=+0       ;REFERENCE CIRCLE ~\n    Q571=+46      ;REF-CIRCLE DIAMETER ~\n    Q222=+70      ;WORKPIECE BLANK DIA. ~\n    Q572=+6       ;NUMBER OF CORNERS ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q220=+2       ;RADIUS / CHAMFER ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q207=+2000    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-10      ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q206=+150     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1500    ;FINISHING FEED RATE\n160 L X+300 Y+200 R0 FMAX M99\n161 L Z+100 R0 FMAX M9\n162 TOOL CALL 36 Z S6000\n163 L Z+100 R0 FMAX M3 M8\n164 CYCL DEF 267 OUTSIDE THREAD MLLNG ~\n    Q335=+40      ;NOMINAL DIAMETER ~\n    Q239=+1.5     ;THREAD PITCH ~\n    Q201=-8       ;DEPTH OF THREAD ~\n    Q355=+0       ;THREADS PER STEP ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q358=+0       ;DEPTH AT FRONT ~\n    Q359=+0       ;OFFSET AT FRONT ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q254=+150     ;F COUNTERBORING ~\n    Q207=+400     ;FEED RATE MILLING ~\n    Q512=+0       ;FEED FOR APPROACH\n165 L X+180 Y+200 R0 FMAX M99\n166 L Z+100 R0 FMAX M9\n167 * - 6 KUPOLA R26 - 257 STUPNE, GULOVA FREZA V Q-SLUCKE, CYKLUS 32\n168 TOOL CALL 22 Z S4500 F2200\n169 L Z+100 R0 FMAX M3 M8\n170 CYCL DEF 257 CIRCULAR STUD ~\n    Q223=+52      ;FINISHED PART DIA. ~\n    Q222=+80      ;WORKPIECE BLANK DIA. ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q207=+2200    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-30      ;DEPTH ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q206=+150     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q376=-1       ;STARTING ANGLE ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1500    ;FINISHING FEED RATE\n171 L X+540 Y+330 R0 FMAX M99\n172 CYCL DEF 257 CIRCULAR STUD ~\n    Q223=+46      ;FINISHED PART DIA. ~\n    Q222=+52      ;WORKPIECE BLANK DIA. ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q207=+2200    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-12      ;DEPTH ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q376=-1       ;STARTING ANGLE ~\n    Q215=+1       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1500    ;FINISHING FEED RATE\n173 L X+540 Y+330 R0 FMAX M99\n174 CYCL DEF 257 CIRCULAR STUD ~\n    Q223=+34      ;FINISHED PART DIA. ~\n    Q222=+46      ;WORKPIECE BLANK DIA. ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q207=+2200    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-5       ;DEPTH ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q370=+1       ;TOOL PATH OVERLAP ~\n    Q376=-1       ;STARTING ANGLE ~\n    Q215=+1       ;MACHINING OPERATION ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+1500    ;FINISHING FEED RATE\n175 L X+540 Y+330 R0 FMAX M99\n176 L Z+100 R0 FMAX M9\n177 Q20 = +540\n178 Q21 = +330\n179 Q22 = -26\n180 Q23 = +26\n181 TOOL CALL 32 Z S4500 F2500\n182 L Z+100 R0 FMAX M3 M8\n183 Q24 = +10\n184 Q28 = +0.3\n185 Q37 = +84\n186 Q38 = +12\n187 Q29 = -6\n188 Q51 = +2500\n189 CALL LBL 40\n190 L Z+100 R0 FMAX M9\n191 CYCL DEF 32.0 TOLERANCE\n192 CYCL DEF 32.1 T0.01\n193 CYCL DEF 32.2 HSC-MODE:0\n194 TOOL CALL 6 Z S12000 F2400\n195 L Z+100 R0 FMAX M3 M8\n196 Q24 = +5\n197 Q28 = +0\n198 Q37 = +2.5\n199 Q38 = +88.5\n200 Q29 = +2\n201 Q51 = +2400\n202 CALL LBL 40\n203 L Z+100 R0 FMAX M9\n204 CYCL DEF 32.0 TOLERANCE\n205 CYCL DEF 32.1\n206 * - 7 SL KAPSA S OSTROVOM: 14, 20, 21, 22, 22 (Q18), 23, 24\n207 CYCL DEF 14.0 CONTOUR\n208 CYCL DEF 14.1 CONTOUR LABEL20 /21\n209 CYCL DEF 20 CONTOUR DATA ~\n    Q1=-15        ;MILLING DEPTH ~\n    Q2=+1         ;TOOL PATH OVERLAP ~\n    Q3=+0.3       ;ALLOWANCE FOR SIDE ~\n    Q4=+0.2       ;ALLOWANCE FOR FLOOR ~\n    Q5=+0         ;SURFACE COORDINATE ~\n    Q6=+2         ;SET-UP CLEARANCE ~\n    Q7=+50        ;CLEARANCE HEIGHT ~\n    Q8=+0         ;ROUNDING RADIUS ~\n    Q9=+1         ;ROTATIONAL DIRECTION\n210 TOOL CALL 10 Z S2200\n211 L Z+100 R0 FMAX M3 M8\n212 CYCL DEF 21 PILOT DRILLING ~\n    Q10=+5        ;PLUNGING DEPTH ~\n    Q11=+300      ;FEED RATE FOR PLNGNG ~\n    Q13=+15       ;ROUGH-OUT TOOL\n213 CYCL CALL\n214 L Z+100 R0 FMAX M9\n215 TOOL CALL 15 Z S3800\n216 L Z+100 R0 FMAX M3 M8\n217 CYCL DEF 22 ROUGH-OUT ~\n    Q10=+5        ;PLUNGING DEPTH ~\n    Q11=+200      ;FEED RATE FOR PLNGNG ~\n    Q12=+2200     ;FEED RATE F. ROUGHNG ~\n    Q18=+0        ;COARSE ROUGHING TOOL ~\n    Q19=+0        ;FEED RATE FOR RECIP. ~\n    Q208=+99999   ;RETRACTION FEED RATE ~\n    Q401=+100     ;FEED RATE FACTOR ~\n    Q404=+0       ;FINE ROUGH STRATEGY\n218 CYCL CALL\n219 L Z+100 R0 FMAX M9\n220 TOOL CALL 1 Z S8000\n221 L Z+100 R0 FMAX M3 M8\n222 CYCL DEF 22 ROUGH-OUT ~\n    Q10=+5        ;PLUNGING DEPTH ~\n    Q11=+200      ;FEED RATE FOR PLNGNG ~\n    Q12=+1500     ;FEED RATE F. ROUGHNG ~\n    Q18=+15       ;COARSE ROUGHING TOOL ~\n    Q19=+0        ;FEED RATE FOR RECIP. ~\n    Q208=+99999   ;RETRACTION FEED RATE ~\n    Q401=+80      ;FEED RATE FACTOR ~\n    Q404=+1       ;FINE ROUGH STRATEGY\n223 CYCL CALL\n224 L Z+100 R0 FMAX M9\n225 TOOL CALL 33 Z S6000\n226 L Z+100 R0 FMAX M3 M8\n227 CYCL DEF 23 FLOOR FINISHING ~\n    Q11=+200      ;FEED RATE FOR PLNGNG ~\n    Q12=+1200     ;FEED RATE F. ROUGHNG ~\n    Q208=+99999   ;RETRACTION FEED RATE\n228 CYCL CALL\n229 CYCL DEF 24 SIDE FINISHING ~\n    Q9=+1         ;ROTATIONAL DIRECTION ~\n    Q10=+15       ;PLUNGING DEPTH ~\n    Q11=+200      ;FEED RATE FOR PLNGNG ~\n    Q12=+1200     ;FEED RATE F. ROUGHNG ~\n    Q14=+0        ;ALLOWANCE FOR SIDE ~\n    Q438=-1       ;ROUGH-OUT TOOL\n230 CYCL CALL\n231 L Z+100 R0 FMAX M9\n232 * - 8 3D KONTUROVY TAH 276 A TROCHOIDALNA DRAZKA 275\n233 TOOL CALL 31 Z S12000 F1800\n234 L Z+100 R0 FMAX M3 M8\n235 CYCL DEF 14.0 CONTOUR\n236 CYCL DEF 14.1 CONTOUR LABEL30\n237 CYCL DEF 270 CONTOUR TRAIN DATA ~\n    Q390=+3       ;TYPE OF APPROACH ~\n    Q391=+0       ;RADIUS COMPENSATION ~\n    Q392=+3       ;RADIUS ~\n    Q393=+90      ;CENTER ANGLE ~\n    Q394=+0       ;DISTANCE\n238 CYCL DEF 276 THREE-D CONT. TRAIN ~\n    Q1=+0         ;MILLING DEPTH ~\n    Q3=+0         ;ALLOWANCE FOR SIDE ~\n    Q7=+50        ;CLEARANCE HEIGHT ~\n    Q10=+2        ;PLUNGING DEPTH ~\n    Q11=+200      ;FEED RATE FOR PLNGNG ~\n    Q12=+1500     ;FEED RATE F. ROUGHNG ~\n    Q15=+1        ;CLIMB OR UP-CUT ~\n    Q18=+0        ;COARSE ROUGHING TOOL ~\n    Q446=+0.01    ;RESIDUAL MATERIAL ~\n    Q447=+10      ;CONNECTION DISTANCE ~\n    Q448=+2       ;PATH EXTENSION\n239 CYCL CALL\n240 L Z+100 R0 FMAX M9\n241 TOOL CALL 34 Z S9500 F3000\n242 L Z+100 R0 FMAX M3 M8\n243 CYCL DEF 14.0 CONTOUR\n244 CYCL DEF 14.1 CONTOUR LABEL31\n245 CYCL DEF 275 TROCHOIDAL SLOT ~\n    Q215=+0       ;MACHINING OPERATION ~\n    Q219=+16      ;SLOT WIDTH ~\n    Q368=+0       ;ALLOWANCE FOR SIDE ~\n    Q436=+2       ;INFEED PER REV. ~\n    Q207=+3000    ;FEED RATE MILLING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q201=-8       ;DEPTH ~\n    Q202=+8       ;PLUNGING DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q338=+0       ;INFEED FOR FINISHING ~\n    Q385=+2000    ;FINISHING FEED RATE ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q366=+2       ;PLUNGE ~\n    Q369=+0       ;ALLOWANCE FOR FLOOR ~\n    Q439=+0       ;FEED RATE REFERENCE\n246 CYCL CALL\n247 L Z+100 R0 FMAX M9\n248 * - 9 TRANSFORMACIE: 7 POSUN, 8 ZRKADLENIE, 10 ROTACIA\n249 TOOL CALL 2 Z S11000 F1500\n250 L Z+100 R0 FMAX M3 M8\n251 CYCL DEF 7.0 DATUM SHIFT\n252 CYCL DEF 7.1 X+660\n253 CYCL DEF 7.2 Y+200\n254 CALL LBL 50\n255 CYCL DEF 8.0 MIRROR IMAGE\n256 CYCL DEF 8.1 X\n257 CALL LBL 50\n258 CYCL DEF 8.0 MIRROR IMAGE\n259 CYCL DEF 8.1 X Y\n260 CALL LBL 50\n261 CYCL DEF 8.0 MIRROR IMAGE\n262 CYCL DEF 8.1\n263 CYCL DEF 10.0 ROTATION\n264 CYCL DEF 10.1 ROT-90\n265 CALL LBL 50\n266 CYCL DEF 10.0 ROTATION\n267 CYCL DEF 10.1 ROT+0\n268 CYCL DEF 7.0 DATUM SHIFT\n269 CYCL DEF 7.1 X+0\n270 CYCL DEF 7.2 Y+0\n271 L Z+100 R0 FMAX M9\n272 * - 9B TRANS DATUM, 11 MIERKA, 26 MIERKA OSI, 7 PRIRASTKOVO\n273 TOOL CALL 14 Z S12000 F500\n274 L Z+100 R0 FMAX M3 M8\n275 TRANS DATUM AXIS X+660 Y+330\n276 CYCL DEF 11.0 SCALING\n277 CYCL DEF 11.1 SCL0.6\n278 CALL LBL 50\n279 CYCL DEF 11.0 SCALING\n280 CYCL DEF 11.1 SCL1\n281 CYCL DEF 8.0 MIRROR IMAGE\n282 CYCL DEF 8.1 X\n283 CYCL DEF 26.0 AXIS-SPECIFIC SCALING\n284 CYCL DEF 26.1 X1.2 Y0.6 CCX+0 CCY+0\n285 CALL LBL 51\n286 CYCL DEF 26.0 AXIS-SPECIFIC SCALING\n287 CYCL DEF 26.1 X1 Y1 CCX+0 CCY+0\n288 CYCL DEF 8.0 MIRROR IMAGE\n289 CYCL DEF 8.1\n290 CYCL DEF 10.0 ROTATION\n291 CYCL DEF 10.1 ROT+180\n292 CALL LBL 50\n293 CYCL DEF 10.0 ROTATION\n294 CYCL DEF 10.1 ROT+0\n295 CYCL DEF 7.0 DATUM SHIFT\n296 CYCL DEF 7.1 IY-45\n297 CALL LBL 51\n298 TRANS DATUM RESET\n299 L Z+100 R0 FMAX M9\n300 * - 10 NAVRTANIE / SRAZENIE: 240 + 220, PATTERN DEF, 221\n301 TOOL CALL 4 Z S5000\n302 L Z+100 R0 FMAX M3 M8\n303 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-4.5     ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n304 PATTERN DEF ~\n    CIRC1 ( X+60 Y+70 D+30 START+45 NUM4 Z+0 )\n305 CYCL CALL PAT FMAX\n306 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-5.5     ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n307 CYCL DEF 221 CARTESIAN PATTERN ~\n    Q225=+150     ;STARTNG PNT 1ST AXIS ~\n    Q226=+40      ;STARTNG PNT 2ND AXIS ~\n    Q237=+18      ;SPACING IN 1ST AXIS ~\n    Q238=+18      ;SPACING IN 2ND AXIS ~\n    Q242=+4       ;NUMBER OF COLUMNS ~\n    Q243=+3       ;NUMBER OF LINES ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE\n308 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-6.5     ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n309 PATTERN DEF ~\n    ROW1 ( X+140 Y+105 D+20 NUM5 ROT+0 Z+0 )\n310 CYCL CALL PAT FMAX\n311 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-8.5     ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n312 PATTERN DEF ~\n    POS1 ( X+225 Y+25 Z+0 ) ~\n    POS2 ( X+225 Y+60 Z+0 )\n313 CYCL CALL PAT FMAX\n314 L Z+100 R0 FMAX M9\n315 TOOL CALL 26 Z S5000\n316 L Z+100 R0 FMAX M3 M8\n317 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-11      ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n318 CYCL DEF 220 POLAR PATTERN ~\n    Q216=+60      ;CENTER IN 1ST AXIS ~\n    Q217=+70      ;CENTER IN 2ND AXIS ~\n    Q244=+Q63     ;PITCH CIRCLE DIAMETR ~\n    Q245=+0       ;STARTING ANGLE ~\n    Q246=+360     ;STOPPING ANGLE ~\n    Q247=+0       ;STEPPING ANGLE ~\n    Q241=+6       ;NR OF REPETITIONS ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q365=+0       ;TYPE OF TRAVERSE\n319 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+1       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=-13      ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n320 PATTERN DEF ~\n    ROW1 ( X+265 Y+95 D+35 NUM3 ROT+0 Z+0 )\n321 CYCL CALL PAT FMAX\n322 L Z+100 R0 FMAX M9\n323 TOOL CALL 9 Z S3000\n324 L Z+100 R0 FMAX M3 M8\n325 CYCL DEF 240 CENTERING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q343=+0       ;SELECT DIA./DEPTH ~\n    Q201=-2       ;DEPTH ~\n    Q344=+0       ;DIAMETER ~\n    Q206=+400     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.1     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q342=+0       ;ROUGHING DIAMETER ~\n    Q253=+3000    ;F PRE-POSITIONING\n326 PATTERN DEF ~\n    POS1 ( X+385 Y+100 Z+0 ) ~\n    POS2 ( X+390 Y+40 Z+0 ) ~\n    POS3 ( X+455 Y+40 Z+0 ) ~\n    POS4 ( X+630 Y+100 Z+0 ) ~\n    POS5 ( X+685 Y+100 Z+0 ) ~\n    POS6 ( X+630 Y+45 Z+0 ) ~\n    POS7 ( X+670 Y+45 Z+0 )\n327 CYCL CALL PAT FMAX\n328 L Z+100 R0 FMAX M9\n329 * - 10B VRTANIE: 200, 203, 205, 241, Q395, CYCL CALL POS\n330 TOOL CALL 3 Z S4500\n331 L Z+100 R0 FMAX M3 M8\n332 CYCL DEF 203 UNIVERSAL DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-22      ;DEPTH ~\n    Q206=+900     ;FEED RATE FOR PLNGNG ~\n    Q202=+6       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q212=+1       ;DECREMENT ~\n    Q213=+2       ;NR OF BREAKS ~\n    Q205=+2       ;MIN. PLUNGING DEPTH ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q208=+3000    ;RETRACTION FEED RATE ~\n    Q256=+0.2     ;DIST FOR CHIP BRKNG ~\n    Q395=+0       ;DEPTH REFERENCE\n333 CYCL DEF 220 POLAR PATTERN ~\n    Q216=+60      ;CENTER IN 1ST AXIS ~\n    Q217=+70      ;CENTER IN 2ND AXIS ~\n    Q244=+Q63     ;PITCH CIRCLE DIAMETR ~\n    Q245=+0       ;STARTING ANGLE ~\n    Q246=+360     ;STOPPING ANGLE ~\n    Q247=+0       ;STEPPING ANGLE ~\n    Q241=+6       ;NR OF REPETITIONS ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q365=+0       ;TYPE OF TRAVERSE\n334 L Z+100 R0 FMAX M9\n335 TOOL CALL 42 Z S10000\n336 L Z+100 R0 FMAX M3 M8\n337 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-10      ;DEPTH ~\n    Q206=+600     ;FEED RATE FOR PLNGNG ~\n    Q202=+3       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n338 PATTERN DEF ~\n    CIRC1 ( X+60 Y+70 D+30 START+45 NUM4 Z+0 )\n339 CYCL CALL PAT FMAX\n340 L Z+100 R0 FMAX M9\n341 TOOL CALL 44 Z S9000\n342 L Z+100 R0 FMAX M3 M8\n343 CYCL DEF 205 UNIVERSAL PECKING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-14      ;DEPTH ~\n    Q206=+700     ;FEED RATE FOR PLNGNG ~\n    Q202=+4       ;PLUNGING DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q212=+0.5     ;DECREMENT ~\n    Q205=+2       ;MIN. PLUNGING DEPTH ~\n    Q258=+0.2     ;UPPER ADV STOP DIST ~\n    Q259=+0.2     ;LOWER ADV STOP DIST ~\n    Q257=+2       ;DEPTH FOR CHIP BRKNG ~\n    Q256=+0.2     ;DIST FOR CHIP BRKNG ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q379=+0       ;STARTING POINT ~\n    Q253=+3000    ;F PRE-POSITIONING ~\n    Q208=+3000    ;RETRACTION FEED RATE ~\n    Q395=+0       ;DEPTH REFERENCE ~\n    Q373=+0       ;FEED AFTER REMOVAL\n344 CYCL DEF 221 CARTESIAN PATTERN ~\n    Q225=+150     ;STARTNG PNT 1ST AXIS ~\n    Q226=+40      ;STARTNG PNT 2ND AXIS ~\n    Q237=+18      ;SPACING IN 1ST AXIS ~\n    Q238=+18      ;SPACING IN 2ND AXIS ~\n    Q242=+4       ;NUMBER OF COLUMNS ~\n    Q243=+3       ;NUMBER OF LINES ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE\n345 L Z+100 R0 FMAX M9\n346 TOOL CALL 17 Z S7500\n347 L Z+100 R0 FMAX M3 M8\n348 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-15      ;DEPTH ~\n    Q206=+900     ;FEED RATE FOR PLNGNG ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n349 PATTERN DEF ~\n    ROW1 ( X+140 Y+105 D+20 NUM5 ROT+0 Z+0 )\n350 CYCL CALL PAT FMAX\n351 L Z+100 R0 FMAX M9\n352 TOOL CALL 11 Z S5500\n353 L Z+100 R0 FMAX M3 M8\n354 CYCL DEF 205 UNIVERSAL PECKING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-20      ;DEPTH ~\n    Q206=+900     ;FEED RATE FOR PLNGNG ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q212=+0.5     ;DECREMENT ~\n    Q205=+2       ;MIN. PLUNGING DEPTH ~\n    Q258=+0.2     ;UPPER ADV STOP DIST ~\n    Q259=+0.2     ;LOWER ADV STOP DIST ~\n    Q257=+3       ;DEPTH FOR CHIP BRKNG ~\n    Q256=+0.2     ;DIST FOR CHIP BRKNG ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q379=+0       ;STARTING POINT ~\n    Q253=+3000    ;F PRE-POSITIONING ~\n    Q208=+3000    ;RETRACTION FEED RATE ~\n    Q395=+0       ;DEPTH REFERENCE ~\n    Q373=+0       ;FEED AFTER REMOVAL\n355 PATTERN DEF ~\n    POS1 ( X+225 Y+25 Z+0 ) ~\n    POS2 ( X+225 Y+60 Z+0 )\n356 CYCL CALL PAT FMAX\n357 L Z+100 R0 FMAX M9\n358 TOOL CALL 16 Z S3700\n359 L Z+100 R0 FMAX M3 M8\n360 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-26      ;DEPTH ~\n    Q206=+750     ;FEED RATE FOR PLNGNG ~\n    Q202=+8       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n361 PATTERN DEF ~\n    ROW1 ( X+265 Y+95 D+35 NUM3 ROT+0 Z+0 )\n362 CYCL CALL PAT FMAX\n363 L Z+100 R0 FMAX M9\n364 TOOL CALL 23 Z S3900\n365 L Z+100 R0 FMAX M3 M8\n366 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-24      ;DEPTH ~\n    Q206=+780     ;FEED RATE FOR PLNGNG ~\n    Q202=+8       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n367 L X+385 Y+100 R0 FMAX M99\n368 L Z+100 R0 FMAX M9\n369 TOOL CALL 10 Z S2200\n370 L Z+100 R0 FMAX M3 M8\n371 ; PRIECHODNA DIERA - POD DIELOM MIN. 30 MM VOLNO (PODLOZKY)\n372 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-62      ;DEPTH ~\n    Q206=+450     ;FEED RATE FOR PLNGNG ~\n    Q202=+10      ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+1       ;DEPTH REFERENCE\n373 L X+390 Y+40 R0 FMAX M99\n374 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-35      ;DEPTH ~\n    Q206=+450     ;FEED RATE FOR PLNGNG ~\n    Q202=+10      ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n375 CYCL CALL POS X+630 Y+100 Z+0 FMAX\n376 CYCL CALL POS X+685 Y+100 Z+0 FMAX\n377 L Z+100 R0 FMAX M9\n378 TOOL CALL 29 Z S2700\n379 L Z+100 R0 FMAX M3 M8\n380 CYCL DEF 203 UNIVERSAL DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-30      ;DEPTH ~\n    Q206=+550     ;FEED RATE FOR PLNGNG ~\n    Q202=+8       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q212=+1       ;DECREMENT ~\n    Q213=+3       ;NR OF BREAKS ~\n    Q205=+3       ;MIN. PLUNGING DEPTH ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q208=+3000    ;RETRACTION FEED RATE ~\n    Q256=+0.3     ;DIST FOR CHIP BRKNG ~\n    Q395=+0       ;DEPTH REFERENCE\n381 L X+630 Y+45 R0 FMAX M99\n382 L X+670 Y+45 R0 FMAX M99\n383 L Z+100 R0 FMAX M9\n384 TOOL CALL 38 Z S4800\n385 L Z+100 R0 FMAX M3 M8\n386 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-12      ;DEPTH ~\n    Q206=+500     ;FEED RATE FOR PLNGNG ~\n    Q202=+6       ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n387 L X+455 Y+40 R0 FMAX M99\n388 L Z+100 R0 FMAX M9\n389 TOOL CALL 28 Z S3000\n390 L Z+100 R0 FMAX M3\n391 CYCL DEF 241 SINGLE-LIP D.H.DRLNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-55      ;DEPTH ~\n    Q206=+120     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.2     ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q379=+10      ;STARTING POINT ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q208=+1000    ;RETRACTION FEED RATE ~\n    Q426=+5       ;DIR. OF SPINDLE ROT. ~\n    Q427=+50      ;ROT.SPEED INFEED/OUT ~\n    Q428=+3000    ;ROT. SPEED DRILLING ~\n    Q429=+8       ;COOLANT ON ~\n    Q430=+9       ;COOLANT OFF ~\n    Q435=+0       ;DWELL DEPTH ~\n    Q401=+100     ;FEED RATE FACTOR ~\n    Q202=+99999   ;MAX. PLUNGING DEPTH ~\n    Q212=+0       ;DECREMENT ~\n    Q205=+0       ;MIN. PLUNGING DEPTH\n392 L X+455 Y+40 R0 FMAX M99\n393 L Z+100 R0 FMAX M9\n394 * - 10C VYSTRUZOVANIE 201, VYVRTAVANIE 202, SPATNE ZAHLBENIE 204, SRAZENIE\n395 TOOL CALL 21 Z S1500\n396 L Z+100 R0 FMAX M3 M8\n397 CYCL DEF 201 REAMING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-20      ;DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.5     ;DWELL TIME AT DEPTH ~\n    Q208=+500     ;RETRACTION FEED RATE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n398 L X+385 Y+100 R0 FMAX M99\n399 L Z+100 R0 FMAX M9\n400 TOOL CALL 24 Z S2500\n401 L Z+100 R0 FMAX M3 M8\n402 CYCL DEF 9.0 DWELL TIME\n403 CYCL DEF 9.1 DWELL 1.5\n404 CYCL DEF 13.0 ORIENTATION\n405 CYCL DEF 13.1 ANGLE 0\n406 CYCL DEF 202 BORING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-24      ;DEPTH ~\n    Q206=+100     ;FEED RATE FOR PLNGNG ~\n    Q211=+0.2     ;DWELL TIME AT DEPTH ~\n    Q208=+500     ;RETRACTION FEED RATE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q214=+1       ;DISENGAGING DIRECTN ~\n    Q336=+0       ;ANGLE OF SPINDLE\n407 L X+440 Y+95 R0 FMAX M99\n408 L Z+100 R0 FMAX M9\n409 TOOL CALL 25 Z S1200\n410 L Z+100 R0 FMAX M3 M8\n411 CYCL DEF 204 BACK BORING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q249=+5       ;DEPTH OF COUNTERBORE ~\n    Q250=+60      ;MATERIAL THICKNESS ~\n    Q251=+3.5     ;OFF-CENTER DISTANCE ~\n    Q252=+15      ;TOOL EDGE HEIGHT ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q254=+120     ;F COUNTERBORING ~\n    Q255=+0.5     ;DWELL TIME ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q214=+1       ;DISENGAGING DIRECTN ~\n    Q336=+0       ;ANGLE OF SPINDLE\n412 L X+390 Y+40 R0 FMAX M99\n413 L Z+100 R0 FMAX M9\n414 TOOL CALL 13 Z S2500\n415 L Z+100 R0 FMAX M3 M8\n416 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-11      ;DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q202=+11      ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0.2     ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n417 L X+630 Y+100 R0 FMAX M99\n418 L X+685 Y+100 R0 FMAX M99\n419 CYCL DEF 200 DRILLING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-8.5     ;DEPTH ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q202=+8.5     ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q211=+0.2     ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n420 L X+630 Y+45 R0 FMAX M99\n421 L X+670 Y+45 R0 FMAX M99\n422 L Z+100 R0 FMAX M9\n423 * - 10D ZAVITY: 206, 207, 209, FREZOVANIE 262-265\n424 TOOL CALL 5 Z S600\n425 L Z+100 R0 FMAX M3 M8\n426 CYCL DEF 207 RIGID TAPPING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-18      ;DEPTH OF THREAD ~\n    Q239=+1.5     ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n427 CYCL DEF 220 POLAR PATTERN ~\n    Q216=+60      ;CENTER IN 1ST AXIS ~\n    Q217=+70      ;CENTER IN 2ND AXIS ~\n    Q244=+Q63     ;PITCH CIRCLE DIAMETR ~\n    Q245=+0       ;STARTING ANGLE ~\n    Q246=+360     ;STOPPING ANGLE ~\n    Q247=+0       ;STEPPING ANGLE ~\n    Q241=+6       ;NR OF REPETITIONS ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q365=+0       ;TYPE OF TRAVERSE\n428 L Z+100 R0 FMAX M9\n429 TOOL CALL 43 Z S1200\n430 L Z+100 R0 FMAX M3 M8\n431 CYCL DEF 207 RIGID TAPPING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-8       ;DEPTH OF THREAD ~\n    Q239=+0.7     ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n432 PATTERN DEF ~\n    CIRC1 ( X+60 Y+70 D+30 START+45 NUM4 Z+0 )\n433 CYCL CALL PAT FMAX\n434 L Z+100 R0 FMAX M9\n435 TOOL CALL 45 Z S600\n436 L Z+100 R0 FMAX M3 M8\n437 CYCL DEF 206 TAPPING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-10      ;DEPTH OF THREAD ~\n    Q206=+480     ;FEED RATE FOR PLNGNG ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n438 CYCL DEF 221 CARTESIAN PATTERN ~\n    Q225=+150     ;STARTNG PNT 1ST AXIS ~\n    Q226=+40      ;STARTNG PNT 2ND AXIS ~\n    Q237=+18      ;SPACING IN 1ST AXIS ~\n    Q238=+18      ;SPACING IN 2ND AXIS ~\n    Q242=+4       ;NUMBER OF COLUMNS ~\n    Q243=+3       ;NUMBER OF LINES ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q301=+1       ;MOVE TO CLEARANCE\n439 L Z+100 R0 FMAX M9\n440 TOOL CALL 46 Z S900\n441 L Z+100 R0 FMAX M3 M8\n442 CYCL DEF 207 RIGID TAPPING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-12      ;DEPTH OF THREAD ~\n    Q239=+1       ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n443 PATTERN DEF ~\n    ROW1 ( X+140 Y+105 D+20 NUM5 ROT+0 Z+0 )\n444 CYCL CALL PAT FMAX\n445 L Z+100 R0 FMAX M9\n446 TOOL CALL 18 Z S700\n447 L Z+100 R0 FMAX M3 M8\n448 CYCL DEF 209 TAPPING W/ CHIP BRKG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-16      ;DEPTH OF THREAD ~\n    Q239=+1.25    ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q257=+5       ;DEPTH FOR CHIP BRKNG ~\n    Q256=+1       ;DIST FOR CHIP BRKNG ~\n    Q336=+0       ;ANGLE OF SPINDLE ~\n    Q403=+1       ;RPM FACTOR\n449 PATTERN DEF ~\n    POS1 ( X+225 Y+25 Z+0 ) ~\n    POS2 ( X+225 Y+60 Z+0 )\n450 CYCL CALL PAT FMAX\n451 L Z+100 R0 FMAX M9\n452 TOOL CALL 20 Z S8000\n453 L Z+100 R0 FMAX M3 M8\n454 CYCL DEF 262 THREAD MILLING ~\n    Q335=+12      ;NOMINAL DIAMETER ~\n    Q239=+1.75    ;THREAD PITCH ~\n    Q201=-20      ;DEPTH OF THREAD ~\n    Q355=+0       ;THREADS PER STEP ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q207=+600     ;FEED RATE MILLING ~\n    Q512=+0       ;FEED FOR APPROACH\n455 L X+265 Y+95 R0 FMAX M99\n456 CYCL DEF 263 THREAD MLLNG/CNTSNKG ~\n    Q335=+12      ;NOMINAL DIAMETER ~\n    Q239=+1.75    ;THREAD PITCH ~\n    Q201=-20      ;DEPTH OF THREAD ~\n    Q356=-21      ;COUNTERSINKING DEPTH ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q357=+0.2     ;CLEARANCE TO SIDE ~\n    Q358=+0       ;DEPTH AT FRONT ~\n    Q359=+0       ;OFFSET AT FRONT ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q254=+200     ;F COUNTERBORING ~\n    Q207=+600     ;FEED RATE MILLING ~\n    Q512=+0       ;FEED FOR APPROACH\n457 L X+300 Y+95 R0 FMAX M99\n458 L Z+100 R0 FMAX M9\n459 TOOL CALL 19 Z S450\n460 L Z+100 R0 FMAX M3 M8\n461 CYCL DEF 207 RIGID TAPPING ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q201=-20      ;DEPTH OF THREAD ~\n    Q239=+1.75    ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n462 L X+335 Y+95 R0 FMAX M99\n463 L Z+100 R0 FMAX M9\n464 TOOL CALL 47 Z S7000\n465 L Z+100 R0 FMAX M3 M8\n466 CYCL DEF 264 THREAD DRILLNG/MLLNG ~\n    Q335=+8       ;NOMINAL DIAMETER ~\n    Q239=+1.25    ;THREAD PITCH ~\n    Q201=-16      ;DEPTH OF THREAD ~\n    Q356=-19      ;TOTAL HOLE DEPTH ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q351=+1       ;CLIMB OR UP-CUT ~\n    Q202=+5       ;PLUNGING DEPTH ~\n    Q258=+0.2     ;UPPER ADV STOP DIST ~\n    Q257=+0       ;DEPTH FOR CHIP BRKNG ~\n    Q256=+0.2     ;DIST FOR CHIP BRKNG ~\n    Q358=+0       ;DEPTH AT FRONT ~\n    Q359=+0       ;OFFSET AT FRONT ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q206=+300     ;FEED RATE FOR PLNGNG ~\n    Q207=+400     ;FEED RATE MILLING ~\n    Q512=+0       ;FEED FOR APPROACH\n467 L X+280 Y+40 R0 FMAX M99\n468 CYCL DEF 265 HEL. THREAD DRLG/MLG ~\n    Q335=+8       ;NOMINAL DIAMETER ~\n    Q239=+1.25    ;THREAD PITCH ~\n    Q201=-14      ;DEPTH OF THREAD ~\n    Q253=+750     ;F PRE-POSITIONING ~\n    Q358=+0       ;DEPTH AT FRONT ~\n    Q359=+0       ;OFFSET AT FRONT ~\n    Q360=+0       ;COUNTERSINK PROCESS ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q254=+200     ;F COUNTERBORING ~\n    Q207=+400     ;FEED RATE MILLING\n469 L X+320 Y+40 R0 FMAX M99\n470 L Z+100 R0 FMAX M9\n471 TOOL CALL 12 Z S250\n472 L Z+100 R0 FMAX M3 M8\n473 CYCL DEF 207 RIGID TAPPING ~\n    Q200=+3       ;SET-UP CLEARANCE ~\n    Q201=-28      ;DEPTH OF THREAD ~\n    Q239=+2.5     ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE\n474 L X+630 Y+100 R0 FMAX M99\n475 L X+685 Y+100 R0 FMAX M99\n476 L Z+100 R0 FMAX M9\n477 TOOL CALL 30 Z S300\n478 L Z+100 R0 FMAX M3 M8\n479 CYCL DEF 209 TAPPING W/ CHIP BRKG ~\n    Q200=+3       ;SET-UP CLEARANCE ~\n    Q201=-22      ;DEPTH OF THREAD ~\n    Q239=+2       ;THREAD PITCH ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q257=+6       ;DEPTH FOR CHIP BRKNG ~\n    Q256=+1       ;DIST FOR CHIP BRKNG ~\n    Q336=+0       ;ANGLE OF SPINDLE ~\n    Q403=+1.5     ;RPM FACTOR\n480 L X+630 Y+45 R0 FMAX M99\n481 L X+670 Y+45 R0 FMAX M99\n482 L Z+100 R0 FMAX M9\n483 * - 11 ZNACENIE: 224 DATAMATRIX, FRAME/PAT/PITCHCIRC, 225 GRAVIROVANIE, POLARNA HVIEZDA\n484 TOOL CALL 14 Z S12000\n485 L Z+100 R0 FMAX M3 M8\n486 CYCL DEF 200 DRILLING ~\n    Q200=+1       ;SET-UP CLEARANCE ~\n    Q201=-0.3     ;DEPTH ~\n    Q206=+200     ;FEED RATE FOR PLNGNG ~\n    Q202=+0.3     ;PLUNGING DEPTH ~\n    Q210=+0       ;DWELL TIME AT TOP ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+5       ;2ND SET-UP CLEARANCE ~\n    Q211=+0       ;DWELL TIME AT DEPTH ~\n    Q395=+0       ;DEPTH REFERENCE\n487 CYCL DEF 224 DATAMATRIX CODE PATTERN ~\n    Q225=+490     ;STARTNG PNT 1ST AXIS ~\n    Q226=+70      ;STARTNG PNT 2ND AXIS ~\n    QS501=\"TNC 640 TEST\";TEXT ~\n    Q458=+1       ;SIZE SELECTION ~\n    Q459=+3.2     ;SIZE ~\n    Q224=+0       ;ANGLE OF ROTATION ~\n    Q200=+1       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+5       ;2ND SET-UP CLEARANCE\n488 PATTERN DEF ~\n    FRAME1 ( X+484 Y+64 DX+6 DY+6 NUMX11 NUMY11 ROT+0 ROTX+0 ROTY+0 Z+0 ) ~\n    PAT1 ( X+555 Y+70 DX+8 DY+8 NUMX4 NUMY5 ROT+10 ROTX+0 ROTY+0 Z+0 ) ~\n    PITCHCIRC1 ( X+560 Y+30 D+30 START+0 STEP+30 NUM7 Z+0 )\n489 CYCL CALL PAT FMAX\n490 L Z+100 R0 FMAX M9\n491 TOOL CALL 27 Z S12000 F800\n492 L Z+100 R0 FMAX M3 M8\n493 CYCL DEF 225 ENGRAVING ~\n    QS500=\"TNC640 TEST\";ENGRAVING TEXT ~\n    Q513=+6       ;CHARACTER HEIGHT ~\n    Q514=+0       ;SPACE FACTOR ~\n    Q515=+0       ;FONT ~\n    Q516=+0       ;TEXT ARRANGEMENT ~\n    Q374=+0       ;ANGLE OF ROTATION ~\n    Q517=+50      ;CIRCLE RADIUS ~\n    Q207=+800     ;FEED RATE MILLING ~\n    Q201=-0.3     ;DEPTH ~\n    Q206=+200     ;FEED RATE FOR PLNGNG ~\n    Q200=+2       ;SET-UP CLEARANCE ~\n    Q203=+0       ;SURFACE COORDINATE ~\n    Q204=+20      ;2ND SET-UP CLEARANCE ~\n    Q367=+0       ;TEXT POSITION ~\n    Q574=+0       ;TEXT LENGTH ~\n    Q202=+0       ;MAX. PLUNGING DEPTH\n494 L X+486 Y+22 R0 FMAX\n495 CYCL CALL\n496 L Z+100 R0 FMAX M9\n497 TOOL CALL 26 Z S5000 F600\n498 L Z+100 R0 FMAX M3 M8\n499 CC X+600 Y+265\n500 LP PR+12 PA+90 R0 FMAX\n501 L Z+5 R0 FMAX\n502 L Z+2 R0 F3000\n503 QL5 = +0\n504 LBL 61\n505 QL5 = QL5 - 0.4\n506 L Z+QL5 R0 F150\n507 LP PR+12 PA+234 R0 F600\n508 LP PR+12 PA+18\n509 LP PR+12 PA+162\n510 LP PR+12 PA+306\n511 LP PR+12 PA+90\n512 CALL LBL 61 REP2\n513 LP PR+14 PA+90 R0 F600\n514 CP IPA-360 DR- R0 F600\n515 L Z+100 R0 FMAX M9\n516 * - 12 5-OSE: PLANE, CYKLUS 19, TCPM (LEN AK Q91=1)\n517 FN 9: IF +Q91 EQU +0 GOTO LBL 92\n518 TOOL CALL 26 Z S5000 F400\n519 L Z+100 R0 FMAX M3 M8\n520 PLANE SPATIAL SPA+0 SPB+30 SPC+0 TURN MB MAX FMAX SYM- TABLE ROT\n521 L X+0 Y+0 R0 FMAX\n522 L Z+50 R0 FMAX\n523 PLANE RESET TURN MB MAX FMAX\n524 CYCL DEF 19.0 WORKING PLANE\n525 CYCL DEF 19.1 B+15\n526 CYCL DEF 19.0 WORKING PLANE\n527 CYCL DEF 19.1 B+0\n528 CYCL DEF 19.0 WORKING PLANE\n529 CYCL DEF 19.1\n530 FUNCTION TCPM F TCP AXIS POS PATHCTRL AXIS\n531 L X+360 Y+200 Z+100 B+0 C+0 R0 FMAX\n532 FUNCTION RESET TCPM\n533 LBL 92\n534 * - 13 CALL PGM A CYKLUS 12 (LEN AK Q92=1)\n535 FN 9: IF +Q92 EQU +0 GOTO LBL 93\n536 CALL PGM TNC:\\nc_prog\\PODPROGRAM.H\n537 CYCL DEF 12.0 PGM CALL\n538 CYCL DEF 12.1 PGM TNC:\\nc_prog\\KAPSA.H\n539 L X+360 Y+200 R0 FMAX M99\n540 LBL 93\n541 * - 14 KONTROLNE MERANIE (PRESET 98 = LEN POMOCNY)\n542 FN 9: IF +Q90 EQU +0 GOTO LBL 94\n543 STOP\n544 TOOL CALL 99 Z\n545 L Z+100 R0 FMAX\n546 TCH PROBE 410 PRESET INSIDE RECTAN ~\n    Q321=+60      ;CENTER IN 1ST AXIS ~\n    Q322=+330     ;CENTER IN 2ND AXIS ~\n    Q323=+70      ;FIRST SIDE LENGTH ~\n    Q324=+50      ;2ND SIDE LENGTH ~\n    Q261=-6       ;MEASURING HEIGHT ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q301=+0       ;MOVE TO CLEARANCE ~\n    Q305=+98      ;NUMBER IN TABLE ~\n    Q331=+0       ;PRESET ~\n    Q332=+0       ;PRESET ~\n    Q303=+1       ;MEAS. VALUE TRANSFER ~\n    Q381=+0       ;PROBE IN TS AXIS ~\n    Q382=+0       ;1ST CO. FOR TS AXIS ~\n    Q383=+0       ;2ND CO. FOR TS AXIS ~\n    Q384=+0       ;3RD CO. FOR TS AXIS ~\n    Q333=+0       ;PRESET\n547 TCH PROBE 412 PRESET INSIDE CIRCLE ~\n    Q321=+180     ;CENTER IN 1ST AXIS ~\n    Q322=+330     ;CENTER IN 2ND AXIS ~\n    Q262=+60      ;NOMINAL DIAMETER ~\n    Q325=+0       ;STARTING ANGLE ~\n    Q247=+90      ;STEPPING ANGLE ~\n    Q261=-8       ;MEASURING HEIGHT ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q301=+0       ;MOVE TO CLEARANCE ~\n    Q305=+98      ;NUMBER IN TABLE ~\n    Q331=+0       ;PRESET ~\n    Q332=+0       ;PRESET ~\n    Q303=+1       ;MEAS. VALUE TRANSFER ~\n    Q381=+0       ;PROBE IN TS AXIS ~\n    Q382=+0       ;1ST CO. FOR TS AXIS ~\n    Q383=+0       ;2ND CO. FOR TS AXIS ~\n    Q384=+0       ;3RD CO. FOR TS AXIS ~\n    Q333=+0       ;PRESET ~\n    Q423=+4       ;NO. OF PROBE POINTS ~\n    Q365=+1       ;TYPE OF TRAVERSE\n548 TCH PROBE 413 PRESET OUTS. CIRCLE ~\n    Q321=+180     ;CENTER IN 1ST AXIS ~\n    Q322=+200     ;CENTER IN 2ND AXIS ~\n    Q262=+39.8    ;NOMINAL DIAMETER ~\n    Q325=+0       ;STARTING ANGLE ~\n    Q247=+90      ;STEPPING ANGLE ~\n    Q261=-10.5    ;MEASURING HEIGHT ~\n    Q320=+5       ;SET-UP CLEARANCE ~\n    Q260=+20      ;CLEARANCE HEIGHT ~\n    Q301=+1       ;MOVE TO CLEARANCE ~\n    Q305=+98      ;NUMBER IN TABLE ~\n    Q331=+0       ;PRESET ~\n    Q332=+0       ;PRESET ~\n    Q303=+1       ;MEAS. VALUE TRANSFER ~\n    Q381=+0       ;PROBE IN TS AXIS ~\n    Q382=+0       ;1ST CO. FOR TS AXIS ~\n    Q383=+0       ;2ND CO. FOR TS AXIS ~\n    Q384=+0       ;3RD CO. FOR TS AXIS ~\n    Q333=+0       ;PRESET ~\n    Q423=+4       ;NO. OF PROBE POINTS ~\n    Q365=+0       ;TYPE OF TRAVERSE\n549 TCH PROBE 1401 CIRCLE PROBING ~\n    Q1100=+440    ;1ST POINT REF AXIS ~\n    Q1101=+95     ;1ST POINT MINOR AXIS ~\n    Q1102=-10     ;1ST POINT TOOL AXIS ~\n    Q1116=+30     ;DIAMETER 1 ~\n    Q1115=+0      ;GEOMETRY TYPE ~\n    Q423=+4       ;NO. OF PROBE POINTS ~\n    Q325=+0       ;STARTING ANGLE ~\n    Q1119=+360    ;ANGULAR LENGTH ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+1      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1120=+0      ;TRANSER POSITION\n550 TCH PROBE 1402 SPHERE PROBING ~\n    Q1100=+540    ;1ST POINT REF AXIS ~\n    Q1101=+330    ;1ST POINT MINOR AXIS ~\n    Q1102=-26     ;1ST POINT TOOL AXIS ~\n    Q1116=+52     ;DIAMETER 1 ~\n    Q423=+4       ;NO. OF PROBE POINTS ~\n    Q325=+0       ;STARTING ANGLE ~\n    Q1119=+360    ;ANGULAR LENGTH ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+1      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1120=+0      ;TRANSER POSITION\n551 TCH PROBE 1404 PROBE SLOT/RIDGE ~\n    Q1100=+300    ;1ST POINT REF AXIS ~\n    Q1101=+345    ;1ST POINT MINOR AXIS ~\n    Q1102=-4      ;1ST POINT TOOL AXIS ~\n    Q1113=+14     ;WIDTH OF SLOT/RIDGE ~\n    Q1115=+0      ;GEOMETRY TYPE ~\n    Q1114=+0      ;ANGLE OF ROTATION ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+1      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1120=+0      ;TRANSER POSITION\n552 TCH PROBE 1411 PROBING TWO CIRCLES ~\n    Q1100=+385    ;1ST POINT REF AXIS ~\n    Q1101=+100    ;1ST POINT MINOR AXIS ~\n    Q1102=-8      ;1ST POINT TOOL AXIS ~\n    Q1116=+10     ;DIAMETER 1 ~\n    Q1103=+440    ;2ND POINT REF AXIS ~\n    Q1104=+95     ;2ND POINT MINOR AXIS ~\n    Q1105=-10     ;2ND POINT TOOL AXIS ~\n    Q1117=+30     ;DIAMETER 2 ~\n    Q1115=+0      ;GEOMETRY TYPE ~\n    Q423=+4       ;NO. OF PROBE POINTS ~\n    Q325=+0       ;STARTING ANGLE ~\n    Q1119=+360    ;ANGULAR LENGTH ~\n    Q320=+2       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+1      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1126=+0      ;ALIGN ROTARY AXIS ~\n    Q1120=+0      ;TRANSER POSITION ~\n    Q1121=+0      ;CONFIRM ROTATION\n553 TCH PROBE 1412 INCLINED EDGE PROBING ~\n    Q1100=+683.1325;1ST POINT REF AXIS ~\n    Q1101=+8      ;1ST POINT MINOR AXIS ~\n    Q1102=-5      ;1ST POINT TOOL AXIS ~\n    QS400=\"0\"     ;TOLERANCE ~\n    Q1130=+60     ;NOMINAL ANGLE, 1ST LINE ~\n    Q1131=+1      ;PROBE DIRECTION, 1ST LINE ~\n    Q1132=+10     ;FIRST DISTANCE, 1ST LINE ~\n    Q1133=+40     ;SECOND DISTANCE, 1ST LINE ~\n    Q1139=+3      ;OBJECT PLANE ~\n    Q320=+5       ;SET-UP CLEARANCE ~\n    Q260=+50      ;CLEARANCE HEIGHT ~\n    Q1125=+2      ;CLEAR. HEIGHT MODE ~\n    Q309=+0       ;ERROR REACTION ~\n    Q1126=+0      ;ALIGN ROTARY AXIS ~\n    Q1120=+0      ;TRANSER POSITION ~\n    Q1121=+0      ;CONFIRM ROTATION\n554 LBL 94\n555 L Z+250 R0 FMAX M5 M9 M30\n556 * - PODPROGRAMY\n557 LBL 10\n558 L X+8 Y+200 RL\n559 L X+8 Y+360\n560 CT X+40 Y+392\n561 L X+300\n562 CR X+360 Y+392 R+50 DR+\n563 L X+712\n564 RND R40\n565 L Y+280\n566 CC X+712 Y+265\n567 C X+712 Y+250 DR+\n568 L Y+58\n569 L X+683.1325 Y+8\n570 L X+8\n571 CHF 20\n572 L Y+200\n573 LBL 0\n574 LBL 11\n575 L X-30 Y+180 R0 FMAX\n576 L Z+5 R0 FMAX\n577 L Z-10 R0 F1000\n578 APPR LCT X+8 Y+200 R+10 RL F1500\n579 L X+8 Y+360\n580 CT X+40 Y+392\n581 L X+300\n582 CR X+360 Y+392 R+50 DR+\n583 L X+712\n584 RND R40\n585 L Y+280\n586 CC X+712 Y+265\n587 C X+712 Y+250 DR+\n588 L Y+58\n589 L X+683.1325 Y+8\n590 L X+8\n591 CHF 20\n592 L Y+200\n593 DEP LCT X-30 Y+220 R+10 F3000\n594 L Z+100 R0 FMAX\n595 LBL 0\n596 LBL 20\n597 L X+375 Y+200 RL\n598 L Y+160\n599 RND R15\n600 L X+465\n601 RND R15\n602 L Y+240\n603 RND R15\n604 L X+375\n605 RND R15\n606 L Y+200\n607 LBL 0\n608 LBL 21\n609 CC X+420 Y+200\n610 L X+408 Y+200 RL\n611 C X+408 Y+200 DR-\n612 LBL 0\n613 LBL 30\n614 L X+490 Y+225 Z-1 R0\n615 L X+520 Y+240 Z-3\n616 L X+550 Y+215 Z-5\n617 L X+580 Y+240 Z-3\n618 L X+595 Y+225 Z-1\n619 LBL 0\n620 LBL 31\n621 L X+490 Y+165 R0\n622 L X+540 Y+165\n623 CR X+590 Y+165 R+25 DR-\n624 LBL 0\n625 LBL 40\n626 Q30 = Q23 + Q24 + Q28\n627 Q34 = INT ( ( Q38 - Q37 ) / Q29 ) + 1\n628 Q36 = 0\n629 Q25 = Q37\n630 CC X+Q20 Y+Q21\n631 LBL 41\n632 Q26 = Q30 * COS ( Q25 )\n633 Q27 = Q22 + Q30 * SIN ( Q25 ) - Q24\n634 Q31 = Q20 + Q26\n635 FN 10: IF +Q36 NE +0 GOTO LBL 42\n636 L X+Q31 Y+Q21 R0 FMAX\n637 Q32 = Q27 + 2\n638 L Z+Q32 R0 F3000\n639 LBL 42\n640 L X+Q31 Y+Q21 Z+Q27 R0 FQ51\n641 C X+Q31 Y+Q21 DR- FQ51\n642 Q25 = Q25 + Q29\n643 Q36 = Q36 + 1\n644 FN 12: IF +Q36 LT +Q34 GOTO LBL 41\n645 L Z+50 R0 FMAX\n646 LBL 0\n647 LBL 50\n648 L X+25 Y+25 R0 FMAX\n649 L Z+5 R0 FMAX\n650 L Z+2 R0 F3000\n651 L Z-3 R0 F300\n652 APPR LCT X+10 Y+25 R+5 RL F600\n653 L Y+10\n654 L X+40\n655 RND R5\n656 L Y+25\n657 CT X+25 Y+40\n658 L X+10\n659 CHF 4\n660 L Y+25\n661 DEP LCT X+25 Y+25 R+5 F1500\n662 L Z+50 R0 FMAX\n663 LBL 0\n664 LBL 51\n665 L X+25 Y+20 R0 FMAX\n666 L Z+5 R0 FMAX\n667 L Z+2 R0 F3000\n668 L Z-2 R0 F200\n669 APPR LT X+10 Y+20 LEN5 RL F400\n670 L Y+10\n671 L X+40\n672 L Y+30\n673 L X+10\n674 CHF 3\n675 L Y+20\n676 DEP LN LEN5 F1000\n677 L Z+50 R0 FMAX\n678 LBL 0\n679 END PGM TEST_VSETKO MM\n"};
function loadExample(n){const x=EXAMPLES[n];let nm=n,k=1;while(Object.values(st.progs).some(p=>!p.deleted&&p.name===nm))nm=n+'_'+(++k);
  let b=importText(x.txt);if(nm!==n){b[0]='BEGIN PGM '+nm+' MM';b[b.length-1]='END PGM '+nm+' MM'}
  const used=new Set();for(const l of b){const m=/^TOOL CALL\s+(\d+)/.exec(l);if(m)used.add(m[1])}
  const added=[],diff=[];const src=(x.tools||[]).concat(SEED_TOOLS,SAMPLE_TOOLS).filter((t,k,a)=>a.findIndex(y=>y.t===t.t)===k);for(const t of src){if(!used.has(t.t))continue;const e=st.tools.find(z=>String(z.t)===t.t);
    if(!e){st.tools.push({...t});added.push('T'+t.t)}else if(parseFloat(String(e.r).replace(',','.'))!==parseFloat(t.r)||(parseFloat(e.r2||0)||0)!==(parseFloat(t.r2||0)||0))diff.push(t)}
  let repl=[];if(diff.length&&confirm('Príklad '+n+' používa nástroje, ktoré už máte s iným polomerom:\n'+diff.map(t=>{const e=st.tools.find(z=>String(z.t)===t.t);return 'T'+t.t+': váš '+(e.name||'')+' R'+e.r+' → príklad '+(t.name||'')+' R'+t.r}).join('\n')+'\n\nOK = nahradiť nástrojmi z príkladu\nZrušiť = ponechať vaše (simulácia použije vaše polomery)')){
    for(const t of diff){const k=st.tools.findIndex(z=>String(z.t)===t.t);st.tools[k]={...t};repl.push('T'+t.t)}}
  const kept=diff.filter(t=>!repl.includes('T'+t.t)).map(t=>'T'+t.t);
  st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));
  const p=newProg(nm,'MM',b,{sample:true});touch(p);switchTo(p.id);hideSheet();if(added.length||repl.length)toolsChanged();
  toast('Príklad '+nm+' načítaný'+(added.length?' · pridané nástroje '+added.join(', '):'')+(repl.length?' · nahradené '+repl.join(', '):'')+(kept.length?' · '+kept.join(', ')+' máte s iným polomerom – simulácia použije váš':''))}
function openProgs(){
  const ps=Object.values(st.progs).filter(p=>!p.deleted).sort((a,b)=>b.updated-a.updated);
  const d=t=>new Date(t).toLocaleString('sk-SK',{day:'numeric',month:'numeric',hour:'2-digit',minute:'2-digit'});
  sheetSimple('Programy',`<div class="btns" style="margin-bottom:10px"><button class="btn pri" id="pNew">Nový program</button><button class="btn" id="pImp">Importovať .H</button></div>
  <div class="menu" style="margin-bottom:10px">${Object.entries(EXAMPLES).map(([n,x])=>`<button data-ex="${n}">Príklad ${n}.H<span>${esc(x.d)} · doplní chýbajúce nástroje</span></button>`).join('')}</div>
  <ul class="plist">${ps.map(p=>`<li class="${p.id===st.cur?'cur':''}"><button class="op" data-open="${p.id}"><b>${esc(p.name)}.H</b><span>${p.blocks.length} blokov · ${esc(p.unit)} · ${d(p.updated)}${p.sample&&!p.dirty?' · ukážka':''}</span></button><button class="ib" data-dupp="${p.id}" title="Duplikovať" aria-label="Duplikovať ${esc(p.name)}"><svg viewBox="0 0 24 24" style="stroke:var(--ink)"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg></button><button class="ib" data-delp="${p.id}" title="Zmazať" aria-label="Zmazať ${esc(p.name)}"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg></button></li>`).join('')}</ul>
  <p class="note">${dbReady?'Programy sa ukladajú do vášho účtu a sú dostupné na všetkých zariadeniach.':'Programy sa ukladajú v tomto prehliadači.'}</p>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='pNew'){openNew();return}
    if(t.id==='pImp'){$('file').click();return}
    if(t.dataset.ex){loadExample(t.dataset.ex);return}
    if(t.dataset.open){switchTo(t.dataset.open);hideSheet();return}
    if(t.dataset.dupp){const s=st.progs[t.dataset.dupp];let nm=s.name+'_2';let k=2;while(Object.values(st.progs).some(p=>p.name===nm))nm=s.name+'_'+(++k);
      const b=s.blocks.slice();b[0]='BEGIN PGM '+nm+' '+s.unit;if(parse(b[b.length-1]).t==='end')b[b.length-1]='END PGM '+nm+' '+s.unit;const p=newProg(nm,s.unit,b);touch(p);openProgs();return}
    if(t.dataset.delp){const id=t.dataset.delp;const p=st.progs[id];
      if(t.dataset.sure!=='1'){t.dataset.sure='1';t.style.background='var(--err)';t.querySelector('svg').style.stroke='#fff';toast('Ťuknite znova pre zmazanie '+p.name);return}
      p.deleted=true;if(p.synced&&db)flush(id);else delete st.progs[id];
      if(id===st.cur){const k=Object.values(st.progs).filter(x=>!x.deleted).sort((a,b)=>b.updated-a.updated)[0];if(k)switchTo(k.id);else{const n=newProg('NOVY','MM',['BEGIN PGM NOVY MM','BLK FORM 0.1 Z X+0 Y+0 Z-40','BLK FORM 0.2 X+100 Y+100 Z+0','END PGM NOVY MM']);touch(n);switchTo(n.id)}}
      saveLocal();openProgs();return}}}
function openNew(){
  sheetSimple('Nový program',`<div class="fl"><div class="f"><label for="nName">Názov</label><div class="iw"><input id="nName" autocapitalize="characters" placeholder="napr. PRIRUBA_01"></div></div>
  <div class="f"><label>Jednotky</label><div class="chips"><button data-nu="MM" aria-pressed="true">MM</button><button data-nu="INCH" aria-pressed="false">INCH</button></div></div>
  <div class="sec">Polotovar (BLK FORM)</div>
  <div class="f"><label for="nX">X × Y × Z</label><div class="iw"><input id="nX" inputmode="decimal" value="100"><input id="nY" inputmode="decimal" value="100"><input id="nZ" inputmode="decimal" value="40"></div><div class="h">Nulový bod v ľavom dolnom rohu na hornej ploche (Z0 = povrch)</div></div></div>`,
  `<div class="btns"><button class="btn" data-close>Zrušiť</button><button class="btn pri" id="nOk">Vytvoriť</button></div>`);
  let u='MM';
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.nu){u=t.dataset.nu;$('shB').querySelectorAll('[data-nu]').forEach(x=>x.setAttribute('aria-pressed',x===t))}
    if(t.id==='nOk'){const nm=cleanName($('nName').value);if(!nm){toast('Zadajte názov programu');return}
      if(Object.values(st.progs).some(p=>p.name===nm&&!p.deleted)){toast('Program '+nm+' už existuje');return}
      const x=+$('nX').value.replace(',','.')||100,y=+$('nY').value.replace(',','.')||100,z=+$('nZ').value.replace(',','.')||40;
      const p=newProg(nm,u,['BEGIN PGM '+nm+' '+u,'BLK FORM 0.1 Z X+0 Y+0 Z'+sgn(-z),'BLK FORM 0.2 X'+sgn(x)+' Y'+sgn(y)+' Z+0','END PGM '+nm+' '+u]);touch(p);switchTo(p.id);sel=2;hideSheet();renderAll()}}}
function switchTo(id){st.cur=id;sel=0;undoS=[];redoS=[];saveLocal();renderAll();fitView();$('list').scrollTop=0}
function toolPaste(){sheetSimple('Vložiť nástroje',`<p class="note">Vložte obsah TOOL.T alebo riadky z Excelu / CSV vrátane hlavičky (T, NAME, R alebo D, L …).</p><textarea id="tpTxt" class="mono" style="width:100%;min-height:220px;font-size:13px" placeholder="T;NAME;D;L&#10;1;FREZA D12;12;75"></textarea>`,`<div class="btns"><button class="btn" id="tpBack">Späť</button><button class="btn pri" id="tpGo">Načítať</button></div>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.id==='tpBack'){openTools();return}if(t.id==='tpGo'){toolImport($('tpTxt').value,'')}}}
function toolImport(txt,fname){const r=parseToolTable(txt);const L=r.tools.filter(t=>!(t.t==='0'&&!(+t.r)));
  if(!L.length){toast(r.err||'Žiadne nástroje');return}
  const same=(a,b)=>['name','r','r2','a','l','dr','dr2','dl'].every(k=>String(a[k]||'')===String(b[k]||''));
  let nw=0,ch=0,eq=0;for(const t of L){const e=st.tools.find(x=>String(x.t)===t.t);if(!e)nw++;else if(same(e,t))eq++;else ch++}
  const keep=st.tools.filter(x=>!L.some(t=>t.t===String(x.t))).length;
  sheetSimple('Import nástrojov',`<p>${fname?'<b>'+esc(fname)+'</b>: ':''}nájdených <b>${L.length}</b> nástrojov – nové ${nw}, zmenené ${ch}, rovnaké ${eq}.</p>
    <div class="scroll" style="max-height:40vh"><table class="tt"><thead><tr><th>T</th><th>Názov</th><th>R</th><th>R2</th><th>A°</th><th>L</th><th>DR</th></tr></thead><tbody>${L.map(t=>`<tr><td class="mono">${esc(t.t)}</td><td>${esc(t.name)}</td><td class="mono">${esc(t.r)}</td><td class="mono">${esc(t.r2||'')}</td><td class="mono">${esc(t.a||'')}</td><td class="mono">${esc(t.l||'')}</td><td class="mono">${esc(t.dr||'')}</td></tr>`).join('')}</tbody></table></div>
    <p class="note">„Doplniť“ prepíše nástroje s rovnakým číslom a ostatných ${keep} ponechá. „Nahradiť“ zmaže celú doterajšiu tabuľku.</p>`,
    `<div class="btns"><button class="btn" id="tiNo">Zrušiť</button><button class="btn" id="tiRep">Nahradiť</button><button class="btn pri" id="tiMerge">Doplniť</button></div>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.id==='tiNo'){openTools();return}
    if(t.id==='tiRep'&&t.dataset.sure!=='1'){t.dataset.sure='1';t.style.background='var(--err)';t.style.color='#fff';toast('Ťuknite znova – zmaže sa celá doterajšia tabuľka');return}
    if(t.id==='tiRep')st.tools=L.map(x=>({...x}));
    else if(t.id==='tiMerge'){for(const x of L){const k=st.tools.findIndex(y=>String(y.t)===x.t);if(k>=0)st.tools[k]={...x};else st.tools.push({...x})}}
    else return;
    st.tools.sort((a,b)=>(+a.t||0)-(+b.t||0));toolsChanged();toast('Nástroje načítané: '+L.length);openTools()}}
function openTools(){
  const rows=()=>st.tools.map((t,i)=>`<tr><td><input data-ti="${i}" data-tk="t" value="${esc(t.t)}" inputmode="numeric" aria-label="Číslo"></td><td><input data-ti="${i}" data-tk="name" value="${esc(t.name)}" aria-label="Názov" autocapitalize="characters"></td><td><input data-ti="${i}" data-tk="r" value="${esc(t.r)}" inputmode="decimal" aria-label="Polomer"></td><td><input data-ti="${i}" data-tk="r2" value="${esc(t.r2||'')}" inputmode="decimal" aria-label="Rádius rohu R2" placeholder="0"></td><td><input data-ti="${i}" data-tk="a" value="${esc(t.a||'')}" inputmode="decimal" aria-label="Uhol hrotu" placeholder="0"></td><td><input data-ti="${i}" data-tk="l" value="${esc(t.l||'')}" inputmode="decimal" aria-label="Dĺžka"></td><td><button class="ib" data-tdel="${i}" aria-label="Odstrániť"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M6 6l12 12M18 6 6 18"/></svg></button></td></tr>`).join('');
  sheetSimple('Tabuľka nástrojov',`<p class="note">Simulácia berie polomer R podľa čísla v TOOL CALL. R2 je rádius rohu: 0 = valcová fréza, R2 = R guľová, medzi tým rádiusová (torická). A° = uhol hrotu zahlbovača alebo navrtávača (napr. 90): nástroj sa potom kreslí ako kužeľ, 0 = valcová alebo gulová. Zodpovedá tabuľke TOOL.T na stroji – udržiavajte ju zhodnú.</p>
   <div class="scroll"><table class="tt"><thead><tr><th style="width:13%">T</th><th>Názov</th><th style="width:15%">R</th><th style="width:12%">R2</th><th style="width:12%">A°</th><th style="width:13%">L</th><th style="width:48px"></th></tr></thead><tbody id="ttb">${rows()}</tbody></table></div>
   <button class="btn" id="tAdd" style="margin-top:10px;width:100%">Pridať nástroj</button>
   <div class="btns" style="margin-top:8px"><button class="btn" id="tImp">Importovať súbor</button><button class="btn" id="tPaste">Vložiť text</button></div>
   <div class="btns" style="margin-top:8px"><button class="btn" id="tExp">Stiahnuť TOOL.T</button></div>
   <p class="note" style="margin-top:8px">Import: TOOL.T zo stroja (USB / sieť), CSV z Excelu (stĺpce T, NAME, R alebo D, L, R2, DR, T-ANGLE; oddeľovač ; alebo ,) alebo text skopírovaný z tabuľky. Opotrebenie DR/DR2 z importu sa v simulácii pripočíta k R/R2.</p>`,`<div class="btns"><button class="btn pri" data-close>Hotovo</button></div>`);
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='tImp'){$('file').click();return}
    if(t.id==='tPaste'){toolPaste();return}
    if(t.id==='tExp'){saveFile('TOOL.T',toAscii(exportToolT(st.tools,cur().unit)));return}
    if(t.id==='tAdd'){const mx=st.tools.reduce((m,x)=>Math.max(m,+x.t||0),0);st.tools.push({t:String(mx+1),name:'',r:'5',l:''});toolsChanged();$('ttb').innerHTML=rows();return}
    if(t.dataset.tdel){st.tools.splice(+t.dataset.tdel,1);toolsChanged();$('ttb').innerHTML=rows()}}}
function pntsChanged(){st.pntsUpd=Date.now();saveLocal();queue('pointtables');runSim();renderList();renderChk();draw()}
function openPnts(name){const names=Object.keys(st.pnts||{}).sort();
  if(!name){sheetSimple('Tabuľky bodov',`<p class="note">Body pre CYCL CALL PAT po bloku SEL PATTERN. Názov tabuľky sa páruje s názvom súboru v SEL PATTERN (napr. "TNC:\\nc_prog\\DIERY.PNT" → DIERY). Na stroj ju preneste ako súbor .PNT.</p>
     <div class="menu">${names.map(n=>`<button data-pn="${esc(n)}">${esc(n)}.PNT<span>${st.pnts[n].rows.length} bodov</span></button>`).join('')||'<p class="note">Zatiaľ žiadna tabuľka.</p>'}</div>
     <div class="btns" style="margin-top:10px"><button class="btn" id="pnNew">Nová tabuľka</button><button class="btn" id="pnImp">Importovať .PNT</button></div>`,`<div class="btns"><button class="btn pri" data-close>Hotovo</button></div>`);
    sheetCb=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.pn){openPnts(t.dataset.pn);return}
      if(t.id==='pnImp'){$('file').click();return}
      if(t.id==='pnNew'){let k=1;while(st.pnts['BODY'+k])k++;const nm='BODY'+k;st.pnts[nm]={name:nm,unit:cur().unit||'MM',rows:[{x:'+10',y:'+10',z:'+0',fade:'',clamp:''}]};pntsChanged();openPnts(nm)}};return}
  const tb=st.pnts[name];if(!tb){openPnts();return}
  const rows=()=>tb.rows.map((r,i)=>`<tr><td class="mono" style="color:var(--mut)">${i}</td>${['x','y','z'].map(k=>`<td><input data-pi="${i}" data-pk="${k}" value="${esc(r[k])}" inputmode="decimal" aria-label="${k.toUpperCase()}${i}"></td>`).join('')}<td><button class="ib" data-pf="${i}" aria-pressed="${/^Y/i.test(r.fade||'')}" title="Skryť bod (FADE)" style="font-size:12px;font-weight:700">${/^Y/i.test(r.fade||'')?'skr.':'–'}</button></td><td><button class="ib" data-pd="${i}" aria-label="Odstrániť"><svg viewBox="0 0 24 24" style="stroke:var(--err)"><path d="M6 6l12 12M18 6 6 18"/></svg></button></td></tr>`).join('');
  sheetSimple(name+'.PNT',`<label class="fl">Názov tabuľky<input id="pnName" value="${esc(name)}" autocapitalize="characters" class="mono"></label>
    <p class="note">X/Y = poloha bodu, Z = povrch obrobku (s Q203 = 0). „skr.“ = bod sa preskočí (FADE). Použitie v programe: <span class="mono">SEL PATTERN "${esc(name)}.PNT"</span> a potom <span class="mono">CYCL CALL PAT</span>.</p>
    <div class="scroll"><table class="tt"><thead><tr><th style="width:10%">NR</th><th>X</th><th>Y</th><th>Z</th><th style="width:48px">FADE</th><th style="width:48px"></th></tr></thead><tbody id="pnb">${rows()}</tbody></table></div>
    <div class="btns" style="margin-top:10px"><button class="btn" id="pnAdd">Pridať bod</button><button class="btn" id="pnIns">Vložiť SEL PATTERN</button></div>
    <div class="btns" style="margin-top:8px"><button class="btn" id="pnExp">Stiahnuť ${esc(name)}.PNT</button><button class="btn" id="pnDel" style="color:var(--err)">Zmazať tabuľku</button></div>`,`<div class="btns"><button class="btn" id="pnBack">Späť</button><button class="btn pri" data-close>Hotovo</button></div>`);
  let tmr=null;
  $('shB').oninput=e=>{const el=e.target;if(el.dataset.pi!==undefined){tb.rows[+el.dataset.pi][el.dataset.pk]=el.value.trim();clearTimeout(tmr);tmr=setTimeout(pntsChanged,500)}};
  $('pnName').onchange=e=>{const nn=cleanName(e.target.value).toUpperCase();if(!nn||nn===name)return;if(st.pnts[nn]){toast('Tabuľka '+nn+' už existuje');e.target.value=name;return}delete st.pnts[name];tb.name=nn;st.pnts[nn]=tb;pntsChanged();openPnts(nn)};
  sheetCb=e=>{const t=e.target.closest('button');if(!t)return;
    if(t.id==='pnBack'){openPnts();return}
    if(t.id==='pnAdd'){const l=tb.rows[tb.rows.length-1]||{x:'0',y:'0',z:'0'};tb.rows.push({x:l.x,y:l.y,z:l.z||'+0',fade:'',clamp:''});pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.dataset.pd){tb.rows.splice(+t.dataset.pd,1);pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.dataset.pf){const r=tb.rows[+t.dataset.pf];r.fade=/^Y/i.test(r.fade||'')?'':'Y';pntsChanged();$('pnb').innerHTML=rows();return}
    if(t.id==='pnExp'){saveFile(name+'.PNT',exportPNT(tb));return}
    if(t.id==='pnDel'){if(!confirm('Zmazať tabuľku '+name+'.PNT?'))return;delete st.pnts[name];pntsChanged();openPnts();return}
    if(t.id==='pnIns'){hideSheet();insertAt(['SEL PATTERN "'+name+'.PNT"','CYCL CALL PAT FMAX']);return}}}
function toolsChanged(){st.toolsUpd=Date.now();saveLocal();queue('tooltable');runSim();renderList();renderChk();draw()}
function openMenu(){
  sheetSimple('Menu',`<div class="menu">
   <button data-m="progs">Programy<span>otvoriť, nový, zmazať</span></button>
   <button data-m="export">Stiahnuť ${esc(cur().name)}.H<span>pre sieťový disk TNC</span></button>
   <button data-m="copy">Kopírovať text programu<span>do schránky</span></button>
   <button data-m="import">Importovať súbor .H / .PNT / TOOL.T<span>program, tabuľka bodov alebo nástrojov</span></button>
   <button data-m="tools">Tabuľka nástrojov<span>${st.tools.length} nástrojov</span></button>
   <button data-m="pnts">Tabuľky bodov<span>${Object.keys(st.pnts||{}).length} tabuliek .PNT</span></button>
   <button data-m="props">Vlastnosti programu<span>názov, jednotky</span></button>
   <button data-m="net">Prenos na stroj po sieti<span>postup</span></button>
   <button data-m="help">Pomoc<span>ako na to · verzia ${typeof APP_VER!=='undefined'?APP_VER:'?'}</span></button>
  </div><p class="note">Neoficiálna pomôcka na prípravu programov. Pred spustením na stroji program vždy overte v grafike a testovacom behu riadiaceho systému.</p>`);
  sheetCb=e=>{const t=e.target.closest('[data-m]');if(!t)return;const m=t.dataset.m;
    if(m==='progs')openProgs();if(m==='export'){hideSheet();doExport()}if(m==='copy'){hideSheet();doCopy()}if(m==='import')$('file').click();if(m==='tools')openTools();if(m==='pnts')openPnts();if(m==='props')openPgmProps();if(m==='help')openHelp();if(m==='net')openNet()}}
function openNet(){sheetSimple('Prenos na stroj po sieti',`<div class="help">
<p><b>Čo aplikácia robí:</b> súbor <kbd>${esc(cur().name)}.H</kbd> pripraví presne pre TNC – čísla blokov, parametre cyklov s <kbd>~</kbd>, kódovanie ASCII bez diakritiky a konce riadkov CR+LF.</p>
<p><b>Čo nevie:</b> poslať súbor priamo do stroja. Prehliadač nemá prístup do vašej siete a TNC neprijíma súbory cez web. Súbor treba uložiť do zdieľaného priečinka, ktorý má TNC pripojený ako sieťovú jednotku.</p>
<p><b>1. Na stroji raz nastavte sieťovú jednotku:</b> Správa programov → <kbd>NET</kbd> → <kbd>DEFINE NETWORK CONNECTN.</kbd> (v novších verziách v ponuke Nastavenia → Sieť). Zadáte zdieľaný priečinok Windows / NAS (napr. <kbd>&#92;&#92;SERVER&#92;NC_PROG</kbd>), typ <kbd>cifs</kbd>, meno a heslo. Toto nastavenie býva chránené kódom – dohodnite sa s údržbou alebo IT.</p>
<p><b>2. Z PC:</b> Menu → <kbd>Stiahnuť .H</kbd> a súbor uložte priamo do zdieľaného priečinka (alebo ho tam presuňte).</p>
<p><b>3. Z mobilu:</b> stiahnutý súbor uložte do cloudového priečinka (OneDrive, Google Drive, Dropbox…), ktorý sa na PC v dielni synchronizuje do zdieľaného priečinka. Alternatíva: Menu → <kbd>Kopírovať text</kbd> a vložiť do súboru .H na PC.</p>
<p><b>4. Na stroji:</b> Správa programov → sieťová jednotka → súbor skopírujte na <kbd>TNC:&#92;nc_prog</kbd>. Pred obrábaním ho otvorte, skontrolujte v grafike / testovacom behu a až potom spustite.</p>
<p><b>Alternatíva:</b> PC so softvérom TNCremo (prenos cez LSV-2 po Ethernete) – súbor z aplikácie uložíte na PC a prenesiete ním.</p></div>`,`<div class="btns"><button class="btn" data-close>Zavrieť</button><button class="btn pri" id="netDl">Stiahnuť .H</button></div>`);
  sheetCb=e=>{if(e.target.id==='netDl')doExport()}}
function openHelp(){sheetSimple('Pomoc',`<div class="help">
<p><b>Bloky:</b> ťuknite na blok, tým ho vyberiete. Nové bloky sa vkladajú <b>za vybraný blok</b> cez klávesy dole (Dráhy, Nástroj, Cykly…). Dvojité ťuknutie alebo <kbd>Upraviť</kbd> otvorí formulár bloku.</p>
<p><b>Polia:</b> <kbd>I</kbd> = prírastková súradnica, <kbd>±</kbd> = znamienko (mobilná klávesnica nemá mínus), <kbd>Q</kbd> = vloží Q-parameter.</p>
<p><b>Text:</b> režim Text zobrazí celý súbor .H – môžete písať, vkladať a kopírovať. Zmeny sa prevezmú po opustení poľa.</p>
<p><b>Simulácia:</b> 3D ťahom otáčate, v pohľadoch XY/XZ/YZ posúvate, dvoma prstami alebo kolieskom zoomujete. Ťuknutím na dráhu sa vyberie blok. Prehrávanie ukáže postup obrábania.</p>
<p><b>Cykly:</b> parametre zodpovedajú príručke TNC 640 pre softvér 34059x-17 (10/2022). Na starších strojoch môžu niektoré posledné parametre chýbať – aplikácia na to upozorní varovaním. PATTERN DEF a cyklus 224 (DataMatrix) sa simulujú vrátane bodov; kód DataMatrix sa generuje v ASCII režime, takže rozloženie bodov sa môže od stroja líšiť, obsah je rovnaký. Snímacie cykly sa nesimulujú.</p>
<p><b>Offline a inštalácia:</b> na adrese GitHub Pages sa aplikácia po prvom otvorení uloží do zariadenia a funguje aj bez internetu, vrátane 3D. V Chrome na Androide zvoľte v menu ⋮ „Pridať na plochu“ alebo „Inštalovať aplikáciu“, na iPhone v Safari Zdieľať → „Pridať na plochu“. Nová verzia sa stiahne automaticky pri otvorení so signálom.</p>
<p><b>Tabuľka nástrojov – import:</b> menu → Tabuľka nástrojov → Importovať súbor (TOOL.T zo stroja, CSV z Excelu) alebo Vložiť text. Stĺpce sa rozpoznajú podľa hlavičky: T, NAME, L, R (alebo priemer D), R2, DL, DR, DR2, T-ANGLE (uhol hrotu → kužeľ). „Doplniť“ prepíše len nástroje s rovnakým číslom, „Nahradiť“ celú tabuľku. Opotrebenie DR/DR2 sa pripočíta k polomeru. „Stiahnuť TOOL.T“ uloží tabuľku vo formáte HEIDENHAIN – stroj ju však prepíše celú, preto ju na stroj kopírujte len vedome (alebo cez NAHRADIŤ POLIA).</p>
<p><b>Príklady:</b> menu → Programy → Príklad BOGIE_PODEST23.H (podest 1150×530, SL cykly, prstence, vŕtanie, skosenie, M20) alebo Príklad DOSKA.H – kompletný program (snímanie hrany 1410, čelné frézovanie 233, kontúra s RL a APPR/DEP LCT, kapsa 251, navŕtanie/vŕtanie/závity cez PATTERN DEF, drážka guľovou frézou) Príklad FK_2.H – program zo stroja s voľným programovaním kontúr FK (FL, FC, FSELECT) alebo Príklad 4b.H – program zo stroja (vrstvy cez CALL LBL REP, kríž drážok cez FN 0: Q374, vŕtanie s M89 a zmenou Q203) alebo Príklad Deska_zebra.H – skutočný program zo stroja v českom dialógu (2 kusy cez posun nulového bodu 7 a podprogramy LBL, čelo 232, SL ostrov a rebrá nástrojmi T15 D30 a T3 D6). Chýbajúce nástroje doplní do tabuľky nástrojov; ak už máte nástroj s rovnakým číslom, ale iným polomerom, opýta sa, či ho nahradiť.</p>
<p><b>Snímacie cykly:</b> TCH PROBE 400–417 a 1400–1420 sa kreslia fialovo – čiarkovane predpolohovanie, plnou čiarou snímanie. Dotyky sú na menovitej (programovanej) geometrii, sonda začína Q320 + 2 mm pred plochou, ako polomer gule sa berie R nástroja v TOOL CALL (inak 1 mm). Materiál sa neodoberá, namerané hodnoty ani vzťažné body sa nepočítajú – overuje sa poradie a kolízne pohyby. Pri Q301=0 (4xx) je prejazd medzi bodmi priamy vo výške merania; 1412 a 1416 sú zjednodušené na rovinu XY.</p>
<p><b>Tabuľky bodov:</b> menu → Tabuľky bodov. Body X/Y/Z, FADE = bod sa preskočí. „Vložiť SEL PATTERN“ pridá do programu <span class="mono">SEL PATTERN "NAZOV.PNT"</span> a <span class="mono">CYCL CALL PAT FMAX</span>; pred tým musí byť CYCL DEF obrábacieho cyklu. Z bodu sa pripočíta k Q203 (súradnica povrchu). Súbor .PNT stiahnite a skopírujte na stroj do rovnakého adresára ako program (alebo uveďte cestu). Stĺpec CLAMP sa uchováva, ale nesimuluje. Šírky stĺpcov zodpovedajú bežnému formátu – pri prvom použití overte jednu tabuľku na stroji.</p>
<p><b>Obrobok (3D):</b> polotovar z BLK FORM sa zobrazuje ako teleso, z ktorého sa odoberá materiál podľa dráhy nástroja. Model je výšková mapa s <b>presnými hranami</b>: uzly pri stene sa posúvajú na skutočný obrys nástroja (valcová fréza, kužeľ A°, guľa/rádius R2), takže okraje kapsúl, dier a oblúkov sú hladké a steny zvislé, nie zúbkaté po mriežke. Farba = nástroj (legenda hore, práve režúci nástroj je zvýraznený) alebo hĺbka (prepínač Farba). Priechodné otvory sú tmavé. Podrezania a bočné nástroje sa nemodelujú. Prepínače Obrobok / Dráhy / Rýchlo / Stred skrývajú vrstvy; dvojklik = celý pohľad.</p>
<p><b>Kontrola:</b> chyby syntaxe, chýbajúce parametre, rýchloposuv do materiálu, cyklus s aktívnou korekciou, nedefinované LBL a pod. Ťuknutím skočíte na blok.</p>
<p><b>Korekcia RL/RR:</b> s prepínačom <kbd>Stred nástroja</kbd> sa kreslí dráha stredu nástroja (ekvidištanta) – vonkajšie rohy s prechodovým oblúkom, vnútorné rohy v priesečníku. Bodkovane je naprogramovaná kontúra. Porušenie kontúry (nástroj väčší ako prvok) sa hlási v Kontrole.</p>
<p><b>Obmedzenia simulácie:</b> RND/CHF sa presne kreslia len medzi priamkami; PLANE, cyklus 19 a gravírovanie sa graficky nezobrazujú; FK kontúry (FL/FC/FSELECT) sa počítajú a kreslia – ak FSELECT chýba a riešení je viac, použije sa 1. riešenie a Kontrola na to upozorní, preto tvar overte v grafike; FK vnútri kontúr SL (LBL pre cyklus 14) nie je overené; cykly (najmä SL a závitové) sa kreslia zjednodušene. Snímacie cykly sa len kontrolujú.</p>
<p><b>Klávesnica (PC):</b> <kbd>↑</kbd><kbd>↓</kbd> výber, <kbd>Enter</kbd> upraviť, <kbd>Del</kbd> zmazať, <kbd>Ctrl+Z</kbd>/<kbd>Ctrl+Y</kbd>.</p></div>`,`<div class="btns"><button class="btn pri" data-close>Rozumiem</button></div>`)}
async function saveFile(fn,txt){
  try{const d=window.claude&&window.claude.use?await window.claude.use('downloads'):null;if(d){await d.save({filename:fn,data:txt});toast('Súbor '+fn+' pripravený');return}}catch(e){}
  if(!window.claude){try{const u=URL.createObjectURL(new Blob([txt],{type:'application/octet-stream'}));const a=document.createElement('a');a.href=u;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('Súbor '+fn+' stiahnutý');return}catch(e){}}
  showText(txt,fn)}
async function doExport(){saveFile(cur().name+'.H',exportFile(blocks()))}
function showText(txt,fn){sheetSimple(fn,`<p class="note">Sťahovanie tu nie je dostupné – skopírujte text a uložte ho ako ${esc(fn)}.</p><textarea class="ta mono" id="expT" readonly style="min-height:50vh;width:100%">${esc(txt)}</textarea>`,`<div class="btns"><button class="btn" data-close>Zavrieť</button><button class="btn pri" id="cpy">Kopírovať</button></div>`);
  sheetCb=e=>{if(e.target.id==='cpy')doCopy()}}
async function doCopy(){try{await navigator.clipboard.writeText(toAscii(exportText(blocks())));toast('Program skopírovaný')}catch(e){showText(exportText(blocks()),cur().name+'.H')}}
$('file').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  const txt=await f.text();
  if(/\.(t|csv|tch)$/i.test(f.name)||/^\s*BEGIN\s+\S+\.T\b/i.test(txt)){toolImport(txt,f.name);return}
  if(/\.pnt$/i.test(f.name)||/^\s*BEGIN\s+\S+\.PNT\b/i.test(txt)){const t=parsePNT(txt,cleanName(f.name.replace(/\.[^.]+$/,'')));if(!t.rows.length){toast('Tabuľka neobsahuje body');return}st.pnts[t.name]=t;pntsChanged();toast('Tabuľka '+t.name+'.PNT načítaná ('+t.rows.length+' bodov)');openPnts(t.name);return}
  const b=importText(txt);if(!b.length){toast('Súbor je prázdny');return}
  const n0=parse(b[0]);let nm=n0.t==='begin'?n0.name:cleanName(f.name.replace(/\.[^.]+$/,''));const unit=n0.t==='begin'?n0.unit:'MM';
  if(n0.t!=='begin'){b.unshift('BEGIN PGM '+nm+' '+unit);b.push('END PGM '+nm+' '+unit)}
  const ex=Object.values(st.progs).find(p=>p.name===nm&&!p.deleted);if(ex){let k=2;while(Object.values(st.progs).some(p=>p.name===nm+'_'+k))k++;nm=nm+'_'+k;b[0]='BEGIN PGM '+nm+' '+unit;b[b.length-1]='END PGM '+nm+' '+unit}
  const p=newProg(nm,unit,b);touch(p);hideSheet();switchTo(p.id);toast('Importované: '+nm+' ('+b.length+' blokov)')});

let tt=null;function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}

/* ================= udalosti editora ================= */
let lastTap={i:-1,t:0};
$('list').addEventListener('click',e=>{const r=e.target.closest('.row');if(!r)return;const i=+r.dataset.i;const now=Date.now();
  if(i===sel&&lastTap.i===i&&now-lastTap.t<450){editBlock(i);lastTap={i:-1,t:0};return}
  lastTap={i,t:now};if(i!==sel){sel=i;renderList();draw()}});
$('list').addEventListener('keydown',e=>{const b=blocks();
  if(e.key==='ArrowDown'){sel=Math.min(b.length-1,sel+1);renderList();scrollSel();draw();e.preventDefault()}
  else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);renderList();scrollSel();draw();e.preventDefault()}
  else if(e.key==='Enter'){editBlock(sel);e.preventDefault()}
  else if(e.key==='Delete'){delSel();e.preventDefault()}});
document.addEventListener('keydown',e=>{if($('scrim').classList.contains('on')){if(e.key==='Escape')hideSheet();if(e.key==='Enter'&&F&&e.target.tagName==='INPUT'){e.preventDefault();okForm()}return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();e.shiftKey?redo():undo()}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='y'&&e.target.tagName!=='TEXTAREA'){e.preventDefault();redo()}});
function delSel(){const b=blocks();const n=parse(b[sel]||'');if(n.t==='begin'||n.t==='end')return;
  const og=n.t==='oldcyc'?oldGroup(sel):null;if(og){replaceRange(og.a,og.n,[]);sel=Math.max(0,og.a-1)}else{const nb=b.slice();nb.splice(sel,1);commit(nb,Math.max(0,sel-1))}renderList()}
$('bEdit').onclick=()=>editBlock(sel);
$('bDel').onclick=delSel;
$('bDup').onclick=()=>{const b=blocks().slice();b.splice(sel+1,0,b[sel]);commit(b,sel+1);scrollSel()};
$('bUp').onclick=()=>{const b=blocks().slice();if(sel<=1)return;[b[sel-1],b[sel]]=[b[sel],b[sel-1]];commit(b,sel-1);scrollSel()};
$('bDn').onclick=()=>{const b=blocks().slice();if(sel>=b.length-2)return;[b[sel+1],b[sel]]=[b[sel],b[sel+1]];commit(b,sel+1);scrollSel()};
$('undo').onclick=undo;$('redo').onclick=redo;$('menuBtn').onclick=openMenu;$('pgmBtn').onclick=openProgs;
$('grp').addEventListener('click',e=>{const t=e.target.closest('[data-g]');if(!t)return;grp=+t.dataset.g;renderKeys()});
$('kgrid').addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t)keyAction(t.dataset.k)});
function setMode(m){if(m===mode)return;if(mode==='txt')applyTxt();mode=m;$('mBlk').setAttribute('aria-pressed',m==='blk');$('mTxt').setAttribute('aria-pressed',m==='txt');
  $('list').hidden=m!=='blk';$('blkact').hidden=m!=='blk';$('keys').hidden=m!=='blk';$('txt').hidden=m!=='txt';if(m==='txt')$('txt').value=exportText(blocks());else renderList()}
function applyTxt(){const nb=importText($('txt').value);if(!nb.length)return;if(JSON.stringify(nb)!==JSON.stringify(blocks()))commit(nb,Math.min(sel,nb.length-1))}
$('mBlk').onclick=()=>setMode('blk');$('mTxt').onclick=()=>setMode('txt');
$('txt').addEventListener('blur',()=>{if(mode==='txt'){applyTxt()}});
let txtT=null;$('txt').addEventListener('input',()=>{clearTimeout(txtT);txtT=setTimeout(()=>{const nb=importText($('txt').value);if(nb.length){const p=cur();if(JSON.stringify(nb)!==JSON.stringify(p.blocks)){snapshot();p.blocks=nb;syncName(p);touch(p);runSim();renderChk();draw();$('pgmName').textContent=p.name}}},700)});
/* formulár – delegované udalosti */
$('scrim').addEventListener('click',e=>{
  if(e.target.id==='scrim'||e.target.closest('#shX')||e.target.closest('[data-close]')){hideSheet();return}
  if(sheetCb){sheetCb(e);return}
  if(!F)return;const t=e.target.closest('button');if(!t)return;
  if(t.id==='fOk'){okForm();return}
  if(t.id==='fCan'){hideSheet();return}
  if(t.id==='fDel'){const ed=F.edit;hideSheet();replaceRange(ed.a,ed.n,[]);sel=Math.max(0,ed.a-1);renderList();return}
  if(t.dataset.inc){readForm();const k=t.dataset.inc;F.vals[k]=Object.assign({},F.vals[k]||{});F.vals[k].inc=!F.vals[k].inc;t.setAttribute('aria-pressed',F.vals[k].inc);updPrev();return}
  if(t.dataset.pm){const el=$(t.dataset.pm);let v=el.value.trim();v=v.startsWith('-')?v.slice(1):(v.startsWith('+')?'-'+v.slice(1):'-'+v);el.value=v;updPrev();return}
  if(t.dataset.qb){const el=$(t.dataset.qb);let v=el.value.trim();const s=/^[+-]/.test(v)?v[0]:'';v=v.replace(/^[+-]/,'');v=/^Q/i.test(v)?v.replace(/^Q[LR]?/i,''):'Q'+v;el.value=s+v;el.focus();updPrev();return}
  if(t.dataset.seg){readForm();const k=t.dataset.seg;F.vals[k]=t.dataset.v;if(typeof F.spec.f==='function')drawForm();else{t.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===t));updPrev()}return}
  if(t.dataset.chk){readForm();const k=t.dataset.chk;const s=new Set(F.vals[k]||[]);s.has(t.dataset.v)?s.delete(t.dataset.v):s.add(t.dataset.v);F.vals[k]=['X','Y','Z'].filter(x=>s.has(x));t.setAttribute('aria-pressed',s.has(t.dataset.v));updPrev();return}
  if(t.dataset.fm){readForm();F.vals.F=F.vals.F===t.dataset.fm?'':t.dataset.fm;$('f_F').value='';drawForm();return}
  if(t.dataset.pnt){$('f_file').value=t.dataset.pnt+'.PNT';updPrev();return}
  if(t.dataset.tool){const tl=st.tools.find(x=>x.t===t.dataset.tool);$('f_T').value=tl.t;updPrev();return}
});
$('scrim').addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.ti!==undefined){st.tools[+el.dataset.ti][el.dataset.tk]=el.value;clearTimeout(el._t);el._t=setTimeout(toolsChanged,500);return}
  if(F){if(el.id==='f_F'&&el.value.trim()&&(F.vals.F==='MAX'||F.vals.F==='AUTO')){F.vals.F='';const b=$('shB').querySelector('[data-fm]');if(b)b.setAttribute('aria-pressed','false')}updPrev()}});
/* záložky */
function setTab(t){tab=t;document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===t));if(t==='sim'){resize();}if(t==='ed')scrollSel()}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab)});
$('msgs').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(!b)return;sel=+b.dataset.i;if(mode!=='blk')setMode('blk');if(window.matchMedia('(max-width:899px)').matches)setTab('ed');renderList();scrollSel();draw()});

/* ================= 3D zobrazenie ================= */
const cnv=$('cnv'),ctx=cnv.getContext('2d'),glc=$('gl');let W=0,H=0,DPR=1;
const V={yaw:-30,pitch:58,sc:1,ox:0,oy:0,cx:0,cy:0,cz:0,name:'iso'};
const VIEWS={iso:[-30,58],xy:[0,0],xz:[0,90],yz:[-90,90]};
let prog=1;let playing=false;
const LSb=(k,d)=>{try{const v=localStorage.getItem('tnc640:'+k);return v===null?d:v!=='0'}catch(e){return d}};
let showC=LSb('showC',true),showS=LSb('showS',true),showP=LSb('showP2',false),showR=LSb('showR',false);let colTool=LSb('colTool',true);
function P(p){const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;const x=p[0]-V.cx,y=p[1]-V.cy,z=p[2]-V.cz;
  const x1=x*Math.cos(a)-y*Math.sin(a),y1=x*Math.sin(a)+y*Math.cos(a);const ys=y1*Math.cos(b)+z*Math.sin(b);
  return[W/2+x1*V.sc+V.ox,H/2-ys*V.sc+V.oy]}
function bounds(){const mn=[Infinity,Infinity,Infinity],mx=[-Infinity,-Infinity,-Infinity];const add=p=>{for(let k=0;k<3;k++){mn[k]=Math.min(mn[k],p[k]);mx[k]=Math.max(mx[k],p[k])}};
  if(sim&&sim.stock){add(sim.stock.min);add(sim.stock.max)}
  if(sim){const top=sim.stock?sim.stock.max[2]:Infinity;const sp=Math.max(10,sim.stock?(sim.stock.max[0]-sim.stock.min[0])*0.25:30);
    const only=sim.stock&&showS&&!showP&&!showR;
    if(!only)for(const mv of sim.moves){if(sim.stock&&!showR&&(mv.k==='r'||mv.k==='cr'))continue;for(const p of mv.dpts)add([p[0],p[1],Math.min(p[2],top+sp)])}}
  if(!isFinite(mn[0])){add([0,0,0]);add([100,100,-20])}return[mn,mx]}
function autoYaw(){// na výšku orientovanom plátne otočiť dlhý obrobok tak, aby využil výšku
  if(V.name!=='iso'||V.manual||!sim||!sim.stock)return;const a=sim.stock,Lx=a.max[0]-a.min[0],Ly=a.max[1]-a.min[1];
  V.yaw=(H>W*1.15&&Lx>1.4*Ly)?-64:(H>W*1.15&&Ly>1.4*Lx)?-28:-30}
function fitView(){if(!W)return;autoYaw();const[mn,mx]=bounds();
  V.cx=(mn[0]+mx[0])/2;V.cy=(mn[1]+mx[1])/2;V.cz=(mn[2]+mx[2])/2;V.ox=0;V.oy=0;V.sc=1;
  let sx0=Infinity,sx1=-Infinity,sy0=Infinity,sy1=-Infinity;for(const x of[mn[0],mx[0]])for(const y of[mn[1],mx[1]])for(const z of[mn[2],mx[2]]){const p=P([x,y,z]);sx0=Math.min(sx0,p[0]);sx1=Math.max(sx1,p[0]);sy0=Math.min(sy0,p[1]);sy1=Math.max(sy1,p[1])}
  const mxm=Math.max(22,W*0.035),mym=Math.max(34,H*0.06),lt=legendH();V.sc=Math.min((W-2*mxm)/Math.max(1e-6,sx1-sx0),(H-2*mym-30-lt)/Math.max(1e-6,sy1-sy0));if(!isFinite(V.sc)||V.sc<=0)V.sc=1;
  V.ox=0;V.oy=0;{let a0=Infinity,a1=-Infinity,b0=Infinity,b1=-Infinity;for(const x of[mn[0],mx[0]])for(const y of[mn[1],mx[1]])for(const z of[mn[2],mx[2]]){const q=P([x,y,z]);a0=Math.min(a0,q[0]);a1=Math.max(a1,q[0]);b0=Math.min(b0,q[1]);b1=Math.max(b1,q[1])}
    V.ox=W/2-(a0+a1)/2;V.oy=(H+lt)/2-(b0+b1)/2}draw()}
function setView(n){V.name=n;V.manual=false;[V.yaw,V.pitch]=VIEWS[n];document.querySelectorAll('#views button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===n));fitView()}
function css(n){return getComputedStyle($('cv')).getPropertyValue(n).trim()}
function isDark(){return true} // 3D plátno má vždy tmavé pozadie (obrobok sa na ňom lepšie odlíši)
function resize(){const r=$('cv').getBoundingClientRect();if(!r.width||!r.height)return;DPR=Math.min(2,window.devicePixelRatio||1);const first=!W;W=r.width;H=r.height;cnv.width=W*DPR;cnv.height=H*DPR;if(G.r)G.r.setSize(W,H,false);if(first)fitView();else draw()}
const ro=new ResizeObserver(()=>resize());ro.observe($('cv'));
let drawReq=0;
function draw(){if(drawReq)return;drawReq=requestAnimationFrame(()=>{drawReq=0;paint()})}

/* --- WebGL scéna (three.js, ak je k dispozícii) --- */
const G={r:null,ok:false};
// paleta hĺbky: od povrchu (svetlá) po dno (tmavá)
// tlmenejšie farby nástrojov – prvý (zvyčajne najväčšia plocha) pokojný oceľovo-modrý
const TOOLC=[[0.42,0.68,0.86],[0.97,0.6,0.26],[0.4,0.76,0.48],[0.7,0.52,0.92],[0.9,0.38,0.4],[0.93,0.79,0.32],[0.93,0.52,0.74],[0.4,0.82,0.82]];
const DEPTH=[[0xff,0xe0,0x8a],[0xf0,0x93,0x4a],[0xb0,0x44,0x6c],[0x4d,0x27,0x74]];
function depthRGB(t,o,k){t=Math.max(0,Math.min(1,t))*(DEPTH.length-1);const i=Math.min(DEPTH.length-2,Math.floor(t)),f=t-i;const a=DEPTH[i],b=DEPTH[i+1];
  o[k]=(a[0]+(b[0]-a[0])*f)/255;o[k+1]=(a[1]+(b[1]-a[1])*f)/255;o[k+2]=(a[2]+(b[2]-a[2])*f)/255}
function loadThree(){if(window.THREE){initGL();return}
  // najprv lokálna kópia (GitHub Pages, offline), potom CDN
  const src=['lib/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
  const next=i=>{if(i>=src.length||window.THREE){if(window.THREE)initGL();return}const s=document.createElement('script');s.src=src[i];s.onload=()=>window.THREE?initGL():next(i+1);s.onerror=()=>{s.remove();next(i+1)};document.head.appendChild(s)};next(0)}
if('serviceWorker' in navigator&&!window.claude&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
function initGL(){const T=window.THREE;if(!T||G.ok)return;
  try{G.r=new T.WebGLRenderer({canvas:glc,antialias:true,alpha:true,preserveDrawingBuffer:false})}catch(e){G.r=null;return}
  if(!G.r.getContext()){G.r=null;return}
  G.r.setPixelRatio(DPR);G.r.setClearColor(0x000000,0);if(W)G.r.setSize(W,H,false);
  G.scene=new T.Scene();G.cam=new T.OrthographicCamera(-1,1,1,-1,1,40000);G.scene.add(G.cam);
  G.hemi=new T.HemisphereLight(0xffffff,0x5a5e6a,0.8);G.scene.add(G.hemi);
  G.key=new T.DirectionalLight(0xffffff,0.55);G.key.position.set(-0.45,0.75,1);G.cam.add(G.key);G.key.target.position.set(0,0,-1);G.cam.add(G.key.target);
  G.fill=new T.DirectionalLight(0xffffff,0.18);G.fill.position.set(0.6,-0.3,0.4);G.cam.add(G.fill);G.fill.target.position.set(0,0,-1);G.cam.add(G.fill.target);
  G.root=new T.Group();G.scene.add(G.root);
  // nástroj
  G.tool=new T.Group();
  G.mCut=new T.MeshStandardMaterial({color:0xc9ced6,roughness:0.35,metalness:0.35});
  G.mHold=new T.MeshStandardMaterial({color:0x5d6577,roughness:0.45,metalness:0.3});
  const cyl=(r1,r2,h,m)=>{const g=new T.CylinderGeometry(r2,r1,h,32);g.rotateX(Math.PI/2);g.translate(0,0,h/2);return new T.Mesh(g,m)};
  G.cut=cyl(1,1,1,G.mCut);G.hold=cyl(1,1,1,G.mHold);G.cone=cyl(1,1,1,G.mHold);G.tool.add(G.cut,G.hold,G.cone);G.tool.visible=false;G.scene.add(G.tool);
  G.ok=true;G.sim=null;glc.hidden=false;draw()}
function camSync(){const T=window.THREE;const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;
  const R=[Math.cos(a),-Math.sin(a),0],U=[Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b)],D=[-Math.sin(a)*Math.sin(b),-Math.cos(a)*Math.sin(b),Math.cos(b)];
  const tx=V.cx-R[0]*V.ox/V.sc+U[0]*V.oy/V.sc,ty=V.cy-R[1]*V.ox/V.sc+U[1]*V.oy/V.sc,tz=V.cz-R[2]*V.ox/V.sc+U[2]*V.oy/V.sc;
  const c=G.cam;c.left=-W/2/V.sc;c.right=W/2/V.sc;c.top=H/2/V.sc;c.bottom=-H/2/V.sc;const far=20000;
  c.position.set(tx+D[0]*far,ty+D[1]*far,tz+D[2]*far);c.up.set(U[0],U[1],U[2]);c.lookAt(tx,ty,tz);c.near=1;c.far=2*far;c.updateProjectionMatrix()}
// výšková mapa polotovaru
function buildScene(){const T=window.THREE;G.sim=sim;
  while(G.root.children.length){const o=G.root.children.pop();if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()}
  G.hm=null;const dark=isDark();G.dark=dark;
  const[mn,mx]=bounds();
  // mriežka pod obrobkom
  const s=sim.stock;const z0=s?s.min[2]:mn[2];
  const span=Math.max(mx[0]-mn[0],mx[1]-mn[1],20);const step=[1,2,5,10,20,50,100,200].find(v=>span/v<=14)||500;
  const gx0=Math.floor((mn[0]-span*0.06)/step)*step,gx1=Math.ceil((mx[0]+span*0.06)/step)*step,gy0=Math.floor((mn[1]-span*0.06)/step)*step,gy1=Math.ceil((mx[1]+span*0.06)/step)*step;
  const gp=[];for(let x=gx0;x<=gx1+1e-9;x+=step)gp.push(x,gy0,z0-0.6,x,gy1,z0-0.6);for(let y=gy0;y<=gy1+1e-9;y+=step)gp.push(gx0,y,z0-0.6,gx1,y,z0-0.6);
  const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gp,3));
  G.grid=new T.LineSegments(gg,new T.LineBasicMaterial({color:0x2a2c33,depthTest:false,depthWrite:false}));G.grid.renderOrder=-1;G.root.add(G.grid);G.gridStep=step;
  if(!s)return;
  const Lx=s.max[0]-s.min[0],Ly=s.max[1]-s.min[1],Lz=s.max[2]-s.min[2];if(Lx<=0||Ly<=0||Lz<=0)return;
  const mob=window.matchMedia('(max-width:899px)').matches;let rmin=Infinity;for(const mv of sim.moves)if(mv.R>0&&mv.k!=='r'&&mv.dpts.some(p=>p[2]<s.max[2]))rmin=Math.min(rmin,mv.R);
  // rozlíšenie: základ 150/230 buniek, pre malé nástroje jemnejšie (bunka ≤ R/1.3), strop 300/420
  const base=mob?360:480,cap=mob?600:800;const N=Math.round(Math.max(base,Math.min(cap,isFinite(rmin)?Math.max(Lx,Ly)/(rmin/1.3):base)));const h=Math.max(Lx,Ly)/N;
  const nx=Math.max(2,Math.round(Lx/h)),ny=Math.max(2,Math.round(Ly/h));
  const hm={nx,ny,x0:s.min[0],y0:s.min[1],hx:Lx/nx,hy:Ly/ny,top:s.max[2],bot:s.min[2],z:new Float32Array((nx+1)*(ny+1)).fill(s.max[2]),own:new Uint8Array((nx+1)*(ny+1)),ox:new Float32Array((nx+1)*(ny+1)),oy:new Float32Array((nx+1)*(ny+1)),sd:new Float32Array((nx+1)*(ny+1)).fill(Infinity),fi:new Float32Array((nx+1)*(ny+1)).fill(-Infinity),sf:new Uint8Array((nx+1)*(ny+1)),oid:0,mi:0,lim:-1,d:null};
  const cut=new Set();for(const mv of sim.moves)if(mv.R>0&&!mv.probe&&mv.k!=='r'&&mv.k!=='cr'&&mv.dpts.some(p=>p[2]<s.max[2]-1e-6))cut.add(String(mv.tool));
  G.toolIdx={};G.toolList=[];for(const t of sim.tools){const k=String(t.id);if(cut.has(k)&&G.toolIdx[k]===undefined){G.toolList.push(t);G.toolIdx[k]=G.toolList.length}}
  const nv=(nx+1)*(ny+1);const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3);
  hm.stockC=[0.70,0.71,0.77];hm.ao=true;const cs=Math.min(hm.hx,hm.hy);hm.r1=Math.max(1,Math.round(6/cs));hm.r2=Math.max(hm.r1+1,Math.round(15/cs));
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const k=j*(nx+1)+i;pos[k*3]=hm.x0+i*hm.hx;pos[k*3+1]=hm.y0+j*hm.hy;pos[k*3+2]=hm.top;nor[k*3+2]=1;col[k*3]=hm.stockC[0];col[k*3+1]=hm.stockC[1];col[k*3+2]=hm.stockC[2]}
  const idx=new (nv>65535?Uint32Array:Uint16Array)(nx*ny*6);let q=0;
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,c=a+nx+1,d=c+1;idx[q++]=a;idx[q++]=b;idx[q++]=d;idx[q++]=a;idx[q++]=d;idx[q++]=c}
  const g=new T.BufferGeometry();hm.iA=new T.BufferAttribute(idx,1);hm.iA.setUsage(T.DynamicDrawUsage);g.setIndex(hm.iA);
  hm.pA=new T.BufferAttribute(pos,3);hm.nA=new T.BufferAttribute(nor,3);hm.cA=new T.BufferAttribute(col,3);[hm.pA,hm.nA,hm.cA].forEach(a=>a.setUsage(T.DynamicDrawUsage));
  g.setAttribute('position',hm.pA);g.setAttribute('normal',hm.nA);g.setAttribute('color',hm.cA);
  hm.mat=new T.MeshStandardMaterial({vertexColors:true,roughness:0.85,metalness:0,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
  hm.mesh=new T.Mesh(g,hm.mat);hm.mesh.frustumCulled=false;G.root.add(hm.mesh);
  // bočné steny (4 pásy)
  hm.sides=[];const sm=new T.MeshStandardMaterial({color:0x5c5f6b,roughness:0.8,metalness:0});
  const side=(cnt,nrm,pt)=>{const p=new Float32Array(cnt*2*3),n=new Float32Array(cnt*2*3);const ix=[];
    for(let k=0;k<cnt;k++){for(const r of[0,1]){n.set(nrm,(k*2+r)*3)}if(k<cnt-1){const a=k*2,b=a+1,c=a+2,d=a+3;ix.push(a,d,c,a,b,d)}}
    const gg=new T.BufferGeometry();const pa=new T.BufferAttribute(p,3);pa.setUsage(T.DynamicDrawUsage);gg.setAttribute('position',pa);gg.setAttribute('normal',new T.BufferAttribute(n,3));gg.setIndex(ix);
    const m=new T.Mesh(gg,sm);m.frustumCulled=false;G.root.add(m);hm.sides.push({pa,cnt,pt})};
  // pt(k) -> index vrcholu na okraji, poradie tak, aby trojuholníky smerovali von
  side(nx+1,[0,-1,0],k=>k);                       // y=min
  side(ny+1,[1,0,0],k=>k*(nx+1)+nx);              // x=max
  side(nx+1,[0,1,0],k=>ny*(nx+1)+(nx-k));         // y=max
  side(ny+1,[-1,0,0],k=>(ny-k)*(nx+1));           // x=min
  // hrany polotovaru (spodok + zvislé)
  const e=[],a=s.min,b=s.max;const C=[[a[0],a[1]],[b[0],a[1]],[b[0],b[1]],[a[0],b[1]]];
  for(let k=0;k<4;k++){const p=C[k],n=C[(k+1)%4];e.push(p[0],p[1],a[2],n[0],n[1],a[2],p[0],p[1],a[2],p[0],p[1],b[2])}
  const eg=new T.BufferGeometry();eg.setAttribute('position',new T.Float32BufferAttribute(e,3));
  hm.edges=new T.LineSegments(eg,new T.LineBasicMaterial({color:dark?0x9aa3ba:0x7a8299,transparent:true,opacity:0.55}));G.root.add(hm.edges);
  G.hm=hm;hmFull();}
function hmFull(){const hm=G.hm;hm.d=[0,hm.nx,0,hm.ny];hmFlush()}
function hmDirty(i0,i1,j0,j1){const hm=G.hm;if(!hm.d)hm.d=[i0,i1,j0,j1];else{hm.d[0]=Math.min(hm.d[0],i0);hm.d[1]=Math.max(hm.d[1],i1);hm.d[2]=Math.min(hm.d[2],j0);hm.d[3]=Math.max(hm.d[3],j1)}}
function stampSeg(a,b,R,R2,cn){const d=hmStamp(G.hm,a,b,R,R2,cn);if(d)hmDirty(d[0],d[1],d[2],d[3])}
function stampPts(D,R,f,R2,cn){// f = podiel dĺžky (0..1)
  let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=f>=1?Infinity:L*f;
  const maxL=Math.max(3*R,4*G.hm.hx);
  for(let k=1;k<D.length&&rem>0;k++){let a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
    if(l>rem){const t=rem/l;b=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}rem-=l;
    const ll=Math.min(l,Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]));const n=Math.max(1,Math.ceil(ll/maxL));
    for(let s=0;s<n;s++){const t0=s/n,t1=(s+1)/n;stampSeg([a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0,a[2]+(b[2]-a[2])*t0],[a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1,a[2]+(b[2]-a[2])*t1],R,R2,cn)}}}
function hmAdvance(lim){const hm=G.hm;if(lim<hm.lim-1e-9){hm.z.fill(hm.top);hm.own.fill(0);hm.ox.fill(0);hm.oy.fill(0);hm.sd.fill(Infinity);hm.fi.fill(-Infinity);hm.sf.fill(0);hm.mi=0;hmFull()}
  const M=sim.moves;while(hm.mi<M.length&&M[hm.mi].a+(M[hm.mi].len||0)<=lim+1e-9){const mv=M[hm.mi];if(mv.R>0&&!mv.probe){hm.oid=G.toolIdx[String(mv.tool)]||0;stampPts(mv.dpts,mv.R,1,mv.R2,mv.cone)}hm.mi++}
  if(hm.mi<M.length&&M[hm.mi].a<lim){const mv=M[hm.mi];if(mv.R>0&&mv.len&&!mv.probe){hm.oid=G.toolIdx[String(mv.tool)]||0;stampPts(mv.dpts,mv.R,(lim-mv.a)/mv.len,mv.R2,mv.cone)}}
  hm.lim=lim;if(hm.d)hmFlush()}
function hmFlush(){const hm=G.hm;const[i0,i1,j0,j1]=hm.d;hm.d=null;const nx=hm.nx,ny=hm.ny,nx1=nx+1,Z=hm.z,pos=hm.pA.array,nor=hm.nA.array,col=hm.cA.array;
  const mg=hm.r2+1;const a0=Math.max(0,i0-mg),a1=Math.min(nx,i1+mg),b0=Math.max(0,j0-mg),b1=Math.min(ny,j1+mg);const span=Math.max(1e-6,hm.top-hm.bot),sc=hm.stockC;
  // ambient occlusion z výškovej mapy: čím vyššie okolie nad bodom (jamy, steny), tým tmavšie
  const DR=[[1,0],[.7071,.7071],[0,1],[-.7071,.7071],[-1,0],[-.7071,-.7071],[0,-1],[.7071,-.7071]],cs=Math.min(hm.hx,hm.hy);
  const OX=hm.ox,OY=hm.oy,edge=(i,j)=>i===0||j===0||i===nx||j===ny;
  for(let j=b0;j<=b1;j++)for(let i=a0;i<=a1;i++){const k=j*nx1+i,z=Z[k];pos[k*3+2]=z;
    const moved=(OX[k]!==0||OY[k]!==0)&&!edge(i,j),snap=moved&&hm.sd[k]!==Infinity;pos[k*3]=hm.x0+i*hm.hx+(moved?OX[k]:0);pos[k*3+1]=hm.y0+j*hm.hy+(moved?OY[k]:0);
    const zl=Z[j*nx1+Math.max(0,i-1)],zr=Z[j*nx1+Math.min(nx,i+1)],zd=Z[Math.max(0,j-1)*nx1+i],zu=Z[Math.min(ny,j+1)*nx1+i];
    const gx=(zr-zl)/(hm.hx*((i>0&&i<nx)?2:1)),gy=(zu-zd)/(hm.hy*((j>0&&j<ny)?2:1));let gxs=gx,gys=gy;
    if(Math.hypot(gx,gy)>1.2){// strmá stena: sklon z širšieho okolia (±2 bunky), aby tieňovanie po stene nekmitalo
      const g=(ii,jj)=>Z[Math.max(0,Math.min(ny,jj))*nx1+Math.max(0,Math.min(nx,ii))];
      gxs=(g(i+2,j)+g(i+2,j-1)+g(i+2,j+1)-g(i-2,j)-g(i-2,j-1)-g(i-2,j+1))/(12*hm.hx);gys=(g(i,j+2)+g(i-1,j+2)+g(i+1,j+2)-g(i,j-2)-g(i-1,j-2)-g(i+1,j-2))/(12*hm.hy)}
    const il=1/Math.hypot(gxs,gys,1);nor[k*3]=-gxs*il;nor[k*3+1]=-gys*il;nor[k*3+2]=il;
    if(snap){// horná hrana steny: normála vodorovne do vybrania (stena) + mierne hore (hrana)
      const ol=Math.hypot(OX[k],OY[k]);let ux=OX[k],uy=OY[k];if(ol>1e-9){ux/=ol;uy/=ol}
      // smer do vybrania = od uzla k ose; posun ide k obrysu, takže z vonku dovnútra je smer +o, zvnútra von −o: rozhodne nižší sused
      let lx=0,ly=0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>nx||jj>ny)continue;const dz=z-Z[jj*nx1+ii];if(dz>0){lx+=di*dz;ly+=dj*dz}}
      if(lx*ux+ly*uy<0){ux=-ux;uy=-uy}if(Math.hypot(lx,ly)<1e-6){ux=0;uy=0}
      const nl=1/Math.hypot(ux,uy,0.55);nor[k*3]=-ux*nl*-1;nor[k*3+1]=-uy*nl*-1;nor[k*3+2]=0.55*nl}
    else if(z<hm.top-1e-4){// dno pri stene: rovná normála (stena nemá rozmazávať osvetlenie dna)
      for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const ii=i+di,jj=j+dj;if(ii<0||jj<0||ii>nx||jj>ny)continue;const q=jj*nx1+ii;if(hm.sd[q]!==Infinity&&(OX[q]!==0||OY[q]!==0)&&Z[q]>z+0.5){nor[k*3]=0;nor[k*3+1]=0;nor[k*3+2]=1;break}}}
    let oc=0,n=0;const steep=Math.hypot(gx,gy)>1.2;
    if(z<hm.top-1e-4&&!steep){for(const r of[hm.r1,hm.r2]){for(const d of DR){const ii=Math.max(0,Math.min(nx,Math.round(i+d[0]*r))),jj=Math.max(0,Math.min(ny,Math.round(j+d[1]*r)));const e=(Z[jj*nx1+ii]-z)/(r*cs*1.1);oc+=e<=0?0:e>=1?1:e;n++}}oc/=n}
    const m=1-0.5*oc;
    // stena (výškový rozdiel k susedovi > 3 mm): jednotná farba po celej výške, aby sa po úzkych dlhých trojuholníkoch netvorili pruhy
    let dmx=0,bz=z,bk=k;for(const q of[j*nx1+Math.max(0,i-1),j*nx1+Math.min(nx,i+1),Math.max(0,j-1)*nx1+i,Math.min(ny,j+1)*nx1+i]){const dz=Math.abs(Z[q]-z);if(dz>dmx)dmx=dz;if(Z[q]<bz){bz=Z[q];bk=q}}
    if(z<=hm.bot+1e-3){col[k*3]=0.1;col[k*3+1]=0.105;col[k*3+2]=0.12}// priechodný otvor – tmavý ako pozadie
    else if(dmx>6){if(colTool){const tc=TOOLC[((hm.own[bk]||1)-1)%TOOLC.length];col[k*3]=tc[0]*.7;col[k*3+1]=tc[1]*.7;col[k*3+2]=tc[2]*.7}else{depthRGB(0.06+0.94*(hm.top-bz)/span,col,k*3);col[k*3]*=.7;col[k*3+1]*=.7;col[k*3+2]*=.7}}
    else if(z>=hm.top-1e-4){col[k*3]=sc[0];col[k*3+1]=sc[1];col[k*3+2]=sc[2]}
    else if(colTool){const tc=TOOLC[((hm.own[k]||1)-1)%TOOLC.length];const dk=m*(1-0.22*(hm.top-z)/span);col[k*3]=tc[0]*dk;col[k*3+1]=tc[1]*dk;col[k*3+2]=tc[2]*dk}
    else{depthRGB(0.06+0.94*(hm.top-z)/span,col,k*3);col[k*3]*=m;col[k*3+1]*=m;col[k*3+2]*=m}}
  // uhlopriečka štvorca podľa výšok: delí sa po kratšom výškovom rozdiele, aby stena na oblúku netvorila zuby
  {const I=hm.iA.array;const c0=Math.max(0,a0-1),c1=Math.min(nx-1,a1),d0=Math.max(0,b0-1),d1=Math.min(ny-1,b1);
   for(let j=d0;j<=d1;j++)for(let i=c0;i<=c1;i++){const a=j*nx1+i,b=a+1,c=a+nx1,d=c+1,q=(j*nx+i)*6;
     if(Math.abs(Z[a]-Z[d])<=Math.abs(Z[b]-Z[c])+1e-6){I[q]=a;I[q+1]=b;I[q+2]=d;I[q+3]=a;I[q+4]=d;I[q+5]=c}else{I[q]=a;I[q+1]=b;I[q+2]=c;I[q+3]=b;I[q+4]=d;I[q+5]=c}}
   hm.iA.updateRange.offset=(d0*nx+c0)*6;hm.iA.updateRange.count=((d1-d0)*nx+(c1-c0)+1)*6;hm.iA.needsUpdate=true}
  for(const A of[hm.pA,hm.nA,hm.cA]){A.updateRange.offset=b0*nx1*3;A.updateRange.count=(b1-b0+1)*nx1*3;A.needsUpdate=true}
  for(const sd of hm.sides){const p=sd.pa.array;for(let k=0;k<sd.cnt;k++){const v=sd.pt(k);const x=pos[v*3],y=pos[v*3+1];p.set([x,y,Z[v]],k*6);p.set([x,y,hm.bot],k*6+3)}sd.pa.needsUpdate=true}}
// poloha nástroja v čase
function tipAt(lim){if(!sim||!sim.moves.length)return null;let mv=null;for(const m of sim.moves){if(m.a>lim)break;mv=m}if(!mv)return null;
  const f=mv.len?Math.min(1,(lim-mv.a)/mv.len):1;return{mv,p:alongPt(mv.dpts,f),q:alongPt(showC?mv.dpts:mv.pts,f)}}
function alongPt(D,f){let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=L*f;
  for(let k=1;k<D.length;k++){const a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(l>=rem&&l>0){const t=rem/l;return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]}rem-=l}return D[D.length-1]}
function renderGL(tip){if(!G.ok)return false;if(G.sim!==sim||G.dark!==isDark())buildScene();
  if(G.hm){G.root.children.forEach(o=>{if(o!==G.grid)o.visible=showS});if(showS)hmAdvance(prog*sim.total)}
  if(tip&&prog<1){const R=tip.mv.R>0?tip.mv.R:2;const L=Math.max(4*R,12),hh=Math.max(1.6*R,8),hr=Math.max(1.8*R,R+3);
    const cn=tip.mv.probe?0:(tip.mv.cone||0),R2=tip.mv.probe?R:Math.max(0,Math.min(tip.mv.R2||0,R)),key=R+'/'+R2+'/'+cn;
    if(G.toolK!==key){G.toolK=key;const T=window.THREE;
      // profil frézy (rotačné teleso): ploché čelo, zaoblenie R2, valec
      const pr=[new T.Vector2(0,0)],rc=cn?R:R-R2;if(!cn&&rc>0)pr.push(new T.Vector2(rc,0));
      if(cn)pr.push(new T.Vector2(R,Math.min(R*cn,L*0.9)));else if(R2>0)for(let k=1;k<=10;k++){const a=k/10*Math.PI/2;pr.push(new T.Vector2(rc+R2*Math.sin(a),R2-R2*Math.cos(a)))}
      pr.push(new T.Vector2(R,L),new T.Vector2(0,L));
      const lg=new T.LatheGeometry(pr,40);lg.rotateX(Math.PI/2);lg.computeVertexNormals();G.cut.geometry.dispose();G.cut.geometry=lg;G.cut.scale.set(1,1,1);
      G.cone.geometry.dispose();const cg=new T.CylinderGeometry(hr,R*1.05,hr*0.6,32);cg.rotateX(Math.PI/2);cg.translate(0,0,L+hr*0.3);G.cone.geometry=cg}
    G.hold.scale.set(hr,hr,hh);G.hold.position.set(0,0,L+hr*0.6);G.tool.position.set(tip.p[0],tip.p[1],tip.p[2]);G.tool.visible=true}else G.tool.visible=false;
  camSync();G.r.render(G.scene,G.cam);return true}

/* --- 2D vrstva: dráhy, výber, kóty, osi --- */
function paint(){
  if(!W||!sim||!$('cv').offsetWidth)return;ctx.setTransform(DPR,0,0,DPR,0,0);ctx.clearRect(0,0,W,H);
  const col={feed:css('--feed'),rap:css('--rap'),cyc:css('--cyc'),acc:css('--acc'),ink:css('--ink'),line:css('--line'),mut:css('--mut'),pale:css('--pale'),bg:css('--bg'),prb:css('--prb')};
  const lim=prog*sim.total;const tip=tipAt(lim);const gl=renderGL(tip);const solid=gl&&showS&&G.hm;
  // bez WebGL: obrys polotovaru
  if(!gl&&sim.stock){const a=sim.stock.min,b=sim.stock.max;const c=[[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],b[1],a[2]],[a[0],b[1],a[2]],[a[0],a[1],b[2]],[b[0],a[1],b[2]],[b[0],b[1],b[2]],[a[0],b[1],b[2]]].map(P);
    ctx.fillStyle=col.pale;ctx.globalAlpha=.6;ctx.beginPath();[4,5,6,7].forEach((k,j)=>j?ctx.lineTo(...c[k]):ctx.moveTo(...c[k]));ctx.closePath();ctx.fill();ctx.globalAlpha=1;
    ctx.strokeStyle=col.mut;ctx.lineWidth=1;ctx.setLineDash([]);ctx.beginPath();for(const[i,j]of[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]]){ctx.moveTo(...c[i]);ctx.lineTo(...c[j])}ctx.stroke()}
  // nulový bod (symbol)
  {const o=P([0,0,0]);if(o[0]>-20&&o[0]<W+20&&o[1]>-20&&o[1]<H+20){const r=6;ctx.lineWidth=1.4;ctx.strokeStyle=col.ink;ctx.fillStyle=col.bg;ctx.beginPath();ctx.arc(o[0],o[1],r,0,7);ctx.fill();ctx.stroke();
    ctx.fillStyle=col.ink;ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.arc(o[0],o[1],r,-Math.PI/2,0);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(o[0],o[1]);ctx.arc(o[0],o[1],r,Math.PI/2,Math.PI);ctx.closePath();ctx.fill()}}
  // dráhy
  const styl=k=>{ctx.globalAlpha=1;if(k==='p'){ctx.strokeStyle=col.prb;ctx.setLineDash([]);ctx.lineWidth=2.4}else if(k==='pr'){ctx.strokeStyle=col.prb;ctx.setLineDash([3,3]);ctx.lineWidth=1;ctx.globalAlpha=.8}else if(k==='r'){ctx.strokeStyle=col.rap;ctx.setLineDash([5,4]);ctx.lineWidth=1;if(solid)ctx.globalAlpha=.6}else if(k==='cr'){ctx.strokeStyle=col.cyc;ctx.setLineDash([4,4]);ctx.lineWidth=1;ctx.globalAlpha=.55}else if(k==='c'){ctx.strokeStyle=col.cyc;ctx.setLineDash([]);ctx.lineWidth=solid?.9:1.4;if(solid)ctx.globalAlpha=.4}else{ctx.strokeStyle=col.feed;ctx.setLineDash([]);ctx.lineWidth=solid?1.2:1.8;if(solid)ctx.globalAlpha=.7}};
  const partial=(D,f)=>{ctx.beginPath();if(f>=1){D.forEach((p,k)=>{const q=P(p);k?ctx.lineTo(...q):ctx.moveTo(...q)});return}
    let L=0;for(let k=1;k<D.length;k++)L+=Math.hypot(D[k][0]-D[k-1][0],D[k][1]-D[k-1][1],D[k][2]-D[k-1][2]);let rem=L*f;ctx.moveTo(...P(D[0]));
    for(let k=1;k<D.length;k++){const a=D[k-1],b=D[k];const l=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(l>=rem){const t=l?rem/l:1;ctx.lineTo(...P([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]));return}rem-=l;ctx.lineTo(...P(b))}};
  if(showP){
    if(showC){ctx.strokeStyle=col.mut;ctx.lineWidth=1;ctx.setLineDash([2,3]);ctx.globalAlpha=.8;
      for(const mv of sim.moves){if(mv.a>lim)break;if(!mv.cpts)continue;partial(mv.pts,mv.len?Math.min(1,(lim-mv.a)/mv.len):1);ctx.stroke()}ctx.globalAlpha=1;ctx.setLineDash([])}
    for(const mv of sim.moves){if(mv.a>lim)break;if(!showR&&(mv.k==='r'||mv.k==='cr'))continue;styl(mv.k);partial(showC?mv.dpts:mv.pts,mv.len?Math.min(1,(lim-mv.a)/mv.len):1);ctx.stroke()}
    ctx.globalAlpha=1;ctx.setLineDash([])}
  // vybraný blok (s halo)
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const[w,c]of[[6,col.bg],[3,col.acc]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.globalAlpha=w>3?.85:1;
    for(const mv of sim.moves){if(mv.i!==sel)continue;ctx.beginPath();(showC?mv.dpts:mv.pts).forEach((p,k)=>{const q=P(p);k?ctx.lineTo(...q):ctx.moveTo(...q)});ctx.stroke()}}
  ctx.globalAlpha=1;ctx.lineCap='butt';
  // kóty polotovaru
  if(sim.stock)dims(col);
  // nástroj
  if(tip){const p=tip.q;
    if(!gl&&prog<1){const R=tip.mv.R||3;ctx.strokeStyle=col.ink;ctx.lineWidth=1.2;const ring=z=>{ctx.beginPath();for(let k=0;k<=24;k++){const a=k/24*2*Math.PI;const q=P([tip.p[0]+R*Math.cos(a),tip.p[1]+R*Math.sin(a),z]);k?ctx.lineTo(...q):ctx.moveTo(...q)}ctx.stroke()};ring(tip.p[2]);ring(tip.p[2]+R*4)}
    if(prog<1){const tp=P(p);ctx.fillStyle=col.acc;ctx.strokeStyle=col.bg;ctx.lineWidth=2;ctx.beginPath();ctx.arc(tp[0],tp[1],4,0,7);ctx.fill();ctx.stroke();
      $('now').textContent='N'+tip.mv.i+'  '+(blocks()[tip.mv.i]||'').split('\n')[0]+'   X'+fnum(p[0])+' Y'+fnum(p[1])+' Z'+fnum(p[2]);hiRun(tip.mv.i)}else{$('now').textContent='';hiRun(-1)}}
  else{$('now').textContent=sim.moves.length?'':'Žiadne dráhy na zobrazenie – pridajte TOOL CALL a pohyby.';}
  {const lg=document.querySelector('.cv .lg');if(lg)lg.hidden=!(showP||showR||!solid)}
  triad(col);if(solid){if(colTool)toolLegend(col,tip);else depthBar(col)}
}
function pill(t,x,y,col,al){ctx.font='600 11px "JetBrains Mono",monospace';const w=ctx.measureText(t).width+10;ctx.textBaseline='middle';
  ctx.fillStyle=col.bg;ctx.globalAlpha=.88;ctx.beginPath();ctx.roundRect?ctx.roundRect(x-w/2,y-9,w,18,5):ctx.rect(x-w/2,y-9,w,18);ctx.fill();ctx.globalAlpha=1;
  ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();ctx.fillStyle=col.ink;ctx.textAlign='center';ctx.fillText(t,x,y+.5);ctx.textAlign='left';ctx.textBaseline='alphabetic'}
function dims(col){const a=sim.stock.min,b=sim.stock.max;const cx=P([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2]);
  const edges=[];const X=[a[0],b[0]],Y=[a[1],b[1]],Z=[a[2],b[2]];
  for(const y of Y)for(const z of Z)edges.push({ax:0,p:[a[0],y,z],q:[b[0],y,z],L:b[0]-a[0]});
  for(const x of X)for(const z of Z)edges.push({ax:1,p:[x,a[1],z],q:[x,b[1],z],L:b[1]-a[1]});
  for(const x of X)for(const y of Y)edges.push({ax:2,p:[x,y,a[2]],q:[x,y,b[2]],L:b[2]-a[2]});
  const name=['X','Y','Z'];
  for(const ax of[0,1,2]){let best=null,bs=-Infinity;
    for(const e of edges){if(e.ax!==ax)continue;const p=P(e.p),q=P(e.q);const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];const len=Math.hypot(q[0]-p[0],q[1]-p[1]);if(len<34)continue;
      // vonkajšia hrana: najďalej od stredu, preferuj dole/vľavo
      const s=Math.hypot(m[0]-cx[0],m[1]-cx[1])+(ax===2?-(m[0]-cx[0])*0.6:(m[1]-cx[1])*0.6);if(s>bs){bs=s;best={m,p,q}}}
    if(!best)continue;let dx=best.m[0]-cx[0],dy=best.m[1]-cx[1];const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    const x=best.m[0]+dx*16,y=best.m[1]+dy*16;if(x<20||x>W-20||y<14||y>H-14)continue;pill(name[ax]+' '+fnum(edges.find(e=>e.ax===ax).L).replace(/^\+/,''),x,y,col)}}
function triad(col){const ox=W-38,oy=H-(($('now').textContent)?64:38);const a=V.yaw*Math.PI/180,b=V.pitch*Math.PI/180;
  const pr=v=>{const x1=v[0]*Math.cos(a)-v[1]*Math.sin(a),y1=v[0]*Math.sin(a)+v[1]*Math.cos(a);return[x1,-(y1*Math.cos(b)+v[2]*Math.sin(b))]};
  const ax=[['X',[1,0,0],'#e0182d'],['Y',[0,1,0],'#13a05a'],['Z',[0,0,1],col.feed]];
  ctx.fillStyle=col.bg;ctx.globalAlpha=.75;ctx.beginPath();ctx.arc(ox,oy,30,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();
  ctx.font='700 11px Inter,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineCap='round';
  const L=19;ax.map(([n,v,c])=>{const d=pr(v);return{n,c,d,z:Math.hypot(d[0],d[1])}}).sort((p,q)=>q.d[1]-p.d[1]).forEach(o=>{
    if(o.z<0.15){ctx.fillStyle=o.c;ctx.beginPath();ctx.arc(ox,oy,3.5,0,7);ctx.fill();ctx.fillText(o.n,ox+9,oy-8);return}
    ctx.strokeStyle=o.c;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ox+o.d[0]*L,oy+o.d[1]*L);ctx.stroke();ctx.fillStyle=o.c;ctx.fillText(o.n,ox+o.d[0]*(L+8),oy+o.d[1]*(L+8))});
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.lineCap='butt'}
function legendItems(){const L=G.toolList||[];if(!L.length||!(showS&&colTool&&G.hm))return[];ctx.font='600 11px "JetBrains Mono",monospace';
  const wide=W>=520;return L.map((t,k)=>{const nm=(t.name||'').trim();const tx='T'+t.id+(nm&&(wide||L.length<=3)?' '+nm:(t.R?' Ø'+fnum(2*t.R).replace(/^\+/,''):''));return{tx,id:String(t.id),w:ctx.measureText(tx).width+26,c:TOOLC[k%TOOLC.length]}})}
function legendRows(){const it=legendItems();if(!it.length)return{it,rows:[]};const rows=[[]];let x=8;for(const o of it){if(x+o.w>W-8&&rows[rows.length-1].length){rows.push([]);x=8}o.x=x;x+=o.w+6;rows[rows.length-1].push(o)}return{it,rows}}
function legTop(){const lg=document.querySelector('.cv .lg');return lg&&!lg.hidden?lg.offsetHeight+2:0}
function legendH(){try{const r=legendRows().rows.length;return r?r*24+8+legTop():0}catch(e){return 0}}
function toolLegend(col,tip){const{rows}=legendRows();if(!rows.length)return;ctx.font='600 11px "JetBrains Mono",monospace';ctx.textBaseline='middle';
  const act=(tip&&prog<1&&tip.mv)?String(tip.mv.tool):null;const t0=legTop();rows.forEach((r,ri)=>{const y=10+t0+ri*24;for(const o of r){const on=act!==null&&o.id===act;ctx.fillStyle=col.bg;ctx.globalAlpha=.8;ctx.beginPath();ctx.roundRect?ctx.roundRect(o.x,y,o.w,20,10):ctx.rect(o.x,y,o.w,20);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=on?col.acc:col.line;ctx.lineWidth=on?2:1;ctx.stroke();
    ctx.fillStyle='rgb('+o.c.map(v=>Math.round(v*255)).join(',')+')';ctx.beginPath();ctx.arc(o.x+11,y+10,5,0,7);ctx.fill();ctx.fillStyle=col.ink;ctx.fillText(o.tx,o.x+20,y+10.5)}});ctx.textBaseline='alphabetic'}
function depthBar(col){const hm=G.hm;const x=W-22,y0=46,h=Math.min(110,H*0.3);if(H<260)return;
  const g=ctx.createLinearGradient(0,y0,0,y0+h);DEPTH.forEach((c,k)=>g.addColorStop(k/(DEPTH.length-1),'rgb('+c.join(',')+')'));
  ctx.fillStyle=g;ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y0,10,h,4):ctx.rect(x,y0,10,h);ctx.fill();ctx.strokeStyle=col.line;ctx.lineWidth=1;ctx.stroke();
  let zmin=hm.top;for(let k=0;k<hm.z.length;k++)if(hm.z[k]<zmin)zmin=hm.z[k];
  ctx.font='600 10px "JetBrains Mono",monospace';ctx.textAlign='right';ctx.fillStyle=col.mut;
  ctx.fillText('Z'+fnum(hm.top),x-4,y0+8);ctx.fillText('Z'+fnum(hm.bot),x-4,y0+h);
  if(zmin<hm.top-1e-3&&zmin>hm.bot+1e-3){const yy=y0+h*(hm.top-zmin)/(hm.top-hm.bot);ctx.fillStyle=col.ink;ctx.fillText('▸'+fnum(Math.round(zmin*10)/10),x-4,yy+3)}
  ctx.textAlign='left'}
let runI=-1;function hiRun(i){if(i===runI)return;const L=$('list');const o=L.querySelector('.row.run');if(o)o.classList.remove('run');runI=i;if(i>=0){const r=L.querySelector('.row[data-i="'+i+'"]');if(r){r.classList.add('run');if(playing&&!window.matchMedia('(max-width:899px)').matches)r.scrollIntoView({block:'nearest'})}}}
/* ovládanie */
const ptrs=new Map();let pinch=null,dragged=false,downAt=null;
cnv.addEventListener('pointerdown',e=>{cnv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.offsetX,e.offsetY]);dragged=false;downAt=[e.offsetX,e.offsetY];if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}}});
cnv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const pr=ptrs.get(e.pointerId);const dx=e.offsetX-pr[0],dy=e.offsetY-pr[1];ptrs.set(e.pointerId,[e.offsetX,e.offsetY]);
  if(downAt&&Math.hypot(e.offsetX-downAt[0],e.offsetY-downAt[1])>5)dragged=true;
  if(ptrs.size===2&&pinch){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];zoomAt(d/pinch.d,m[0],m[1]);V.ox+=m[0]-pinch.m[0];V.oy+=m[1]-pinch.m[1];pinch={d,m};draw();return}
  if(ptrs.size===1){if(V.name==='iso'&&!e.shiftKey&&e.button!==1){V.manual=true;V.yaw-=dx*0.45;V.pitch=Math.max(0,Math.min(90,V.pitch+dy*0.45))}else{V.ox+=dx;V.oy+=dy}draw()}});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!dragged&&downAt&&ptrs.size===0)pick(downAt[0],downAt[1]);downAt=null};
cnv.addEventListener('pointerup',up);cnv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);pinch=null;downAt=null});
cnv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(Math.exp(-e.deltaY*0.0015),e.offsetX,e.offsetY);draw()},{passive:false});
cnv.addEventListener('dblclick',()=>fitView());
function zoomAt(f,x,y){const ns=Math.max(0.01,Math.min(500,V.sc*f));f=ns/V.sc;V.ox=(V.ox-(x-W/2))*f+(x-W/2);V.oy=(V.oy-(y-H/2))*f+(y-H/2);V.sc=ns}
function pick(x,y){if(!sim)return;let best=null,bd=14;const lim=prog*sim.total;
  for(const mv of sim.moves){if(mv.a>lim)break;if(!showR&&(mv.k==='r'||mv.k==='cr'))continue;const D=showC?mv.dpts:mv.pts;for(let k=1;k<D.length;k++){const a=P(D[k-1]),b=P(D[k]);const d=segD(x,y,a,b);if(d<bd){bd=d;best=mv}}}
  if(best){sel=best.i;renderList();scrollSel();draw();toast('N'+best.i+': '+(blocks()[best.i]||'').split('\n')[0])}}
function segD(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}
$('views').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)setView(b.dataset.v)});
$('fit').onclick=fitView;
function clrLabel(){$('clr').textContent='Farba: '+(colTool?'nástroj':'hĺbka')}clrLabel();
$('clr').onclick=()=>{colTool=!colTool;try{localStorage.setItem('tnc640:colTool',colTool?'1':'0')}catch(e){}clrLabel();if(G.hm)hmFull();draw()};
function tgl(id,k,get,set){const b=$(id);b.setAttribute('aria-pressed',get());b.onclick=()=>{set(!get());b.setAttribute('aria-pressed',get());try{localStorage.setItem('tnc640:'+k,get()?'1':'0')}catch(e){}draw()}}
tgl('ctr','showC',()=>showC,v=>showC=v);tgl('tgS','showS',()=>showS,v=>{showS=v;fitView()});tgl('tgP','showP2',()=>showP,v=>{showP=v;{const lg=document.querySelector('.cv .lg');if(lg)lg.hidden=!(showP||showR||!(G.hm&&showS))}fitView()});tgl('tgR','showR',()=>showR,v=>{showR=v;fitView()});
$('prog').addEventListener('input',e=>{prog=+e.target.value/1000;stopPlay();draw()});
let lastT=0;
function stepPlay(t){if(!playing)return;const dt=lastT?(t-lastT)/1000:0;lastT=t;prog=Math.min(1,prog+dt/(+$('spd').value));$('prog').value=Math.round(prog*1000);draw();if(prog>=1){stopPlay();return}requestAnimationFrame(stepPlay)}
function stopPlay(){playing=false;lastT=0;$('ppI').innerHTML='<path d="M7 4v16l13-8z" fill="currentColor"/>';$('pp').setAttribute('aria-label','Spustiť')}
$('pp').onclick=()=>{if(playing){stopPlay();return}if(prog>=1)prog=0;playing=true;$('ppI').innerHTML='<path d="M7 4h4v16H7zM14 4h4v16h-4z" fill="currentColor"/>';$('pp').setAttribute('aria-label','Pozastaviť');requestAnimationFrame(stepPlay)};
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',draw);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ================= štart ================= */
renderKeys();renderAll();status();loadThree();
const hot=window.claude&&window.claude.hot;
if(hot){hot.snapshot(()=>({cur:st.cur,sel,tab,mode}));const go=d=>{if(d&&d.cur&&st.progs[d.cur]){st.cur=d.cur;sel=Math.min(d.sel||0,cur().blocks.length-1);renderAll();if(d.tab)setTab(d.tab)}};hot.ready?hot.ready(go):go(hot.data)}
})();
