// 물질별 규정수량 자료. 원문: 유해화학물질의 규정수량에 관한 규정(화학물질안전원고시). 원문 단위 톤 → kg 환산.
// 2026-12-06 작성. 별표 2는 연번 88까지만(조회가 잘림). 별표 3은 100종 전부.
window.ENV_DATA = window.ENV_DATA || {};
window.ENV_DATA.chemQty = {
 "source": "「유해화학물질의 규정수량에 관한 규정」(화학물질안전원고시). 현행: 제2026-4호, 2026. 5. 6. 일부개정(행정규칙일련번호 2100000278502). 시행 예정: 제2026-20호, 2026. 10. 14. 일부개정(일련번호 2100000286916).",
 "effective": "2026-12-06 현재 적용: 제2026-4호(부칙 \"이 고시는 발령한 날부터 시행한다\" → 2026-05-06 시행). 제2026-20호는 2026-12-19 시행: 부칙 \"「인체급성유해성물질, 인체만성유해성물질 및 생태유해성물질의 지정고시」(고시 2026. 9. 18.) 시행일부터 시행\" + 지정고시 부칙 <제62419호, 2026. 9. 18.> \"고시 후 3개월이 경과한 날부터 시행\"(국가법령정보센터 표기 [시행 2026. 12. 19.]).",
 "effectiveCurrent": "2026-05-06",
 "effectiveNext": "2026-12-19",
 "note": "별표 3(사고대비물질 100종)은 두 판이 같다(국가법령정보센터의 판별 별표 3 쪽 이미지 3장씩을 화소 단위로 비교해 글자 차이 없음). accident는 2026-12-19 전후 모두 쓸 수 있다. 본문은 제4조 문구만 바뀜('이행대상 여부' → '적용 여부'). 별표 2는 2026-12-19 시행본에서 황산납[Lead sulfate, CAS 7446-14-2]이 연번 29로 새로 들어가 그 뒤 연번이 1씩 밀린다(hazardNextAdded, 각 물질의 noNext). 별표 2는 조회가 5만 자에서 잘려 현행본 연번 88까지만 담았다. 목록에 없다고 해서 대상이 아니라고 판단하면 안 된다. 원문 단위는 톤이고 여기 값은 모두 kg이다. 별표 2 물질이 사고대비물질이면 별표 3 값을 쓴다(accidentNo가 붙은 물질). 별표 2에서 구분(급성/만성/생태)마다 수량이 다른 물질은 min/low/high를 null로 두고 byClass:true와 rows에 구분별 값을 담았다.",
 "unit": "kg",
 "accident": [
  {
   "no": 1,
   "name": "포르말린 또는 포름알데히드(폼알데하이드)[Formalin;Formaldehyde]",
   "cas": "50-00-0",
   "pct": 1,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 2,
   "name": "메틸히드라진(메틸하이드라진)[Methylhydrazine]",
   "cas": "60-34-4",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 20000
  },
  {
   "no": 3,
   "name": "포름산(폼산)[Formic acid]",
   "cas": "64-18-6",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 4,
   "name": "메틸알코올[Methylalcohol]",
   "cas": "67-56-1",
   "pct": 85,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 5,
   "name": "벤젠[Benzene]",
   "cas": "71-43-2",
   "pct": 85,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 6,
   "name": "염화메틸[Methyl chloride]",
   "cas": "74-87-3",
   "pct": 1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 7,
   "name": "메틸아민[Methylamine]",
   "cas": "74-89-5",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 8,
   "name": "시안화수소(사이안화수소)[Hydrogen cyanide]",
   "cas": "74-90-8",
   "pct": 1,
   "min": 5,
   "low": 600,
   "high": 3000
  },
  {
   "no": 9,
   "name": "염화비닐(비닐클로라이드)[Vinyl chloride]",
   "cas": "75-01-4",
   "pct": 0.1,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 10,
   "name": "이황화탄소[Carbon disulfide]",
   "cas": "75-15-0",
   "pct": 0.1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 11,
   "name": "산화에틸렌[Ethylene oxide]",
   "cas": "75-21-8",
   "pct": 0.1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 12,
   "name": "포스겐[Phosgene]",
   "cas": "75-44-5",
   "pct": 1,
   "min": 5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 13,
   "name": "트리메틸아민[Trimethylamine]",
   "cas": "75-50-3",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 14,
   "name": "산화 프로필렌[Propylene oxide]",
   "cas": "75-56-9",
   "pct": 0.1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 15,
   "name": "메틸에틸케톤[Methyl ethyl ketone]",
   "cas": "78-93-3",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 16,
   "name": "메틸비닐케톤[Methyl vinyl ketone]",
   "cas": "78-94-4",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 400000
  },
  {
   "no": 17,
   "name": "아크릴산[Acrylic acid]",
   "cas": "79-10-7",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 18,
   "name": "아크릴산 메틸(메틸아크릴레이트)[Methyl acrylate]",
   "cas": "96-33-3",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 19,
   "name": "니트로벤젠(나이트로벤젠)[Nitrobenzene]",
   "cas": "98-95-3",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 20,
   "name": "4-니트로톨루엔(4-나이트로톨루엔)[4-Nitrotoluene]",
   "cas": "99-99-0",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 21,
   "name": "벤질클로라이드(염화벤질)[Benzyl chloride]",
   "cas": "100-44-7",
   "pct": 25,
   "min": 25,
   "low": 1000,
   "high": 20000
  },
  {
   "no": 22,
   "name": "아크롤레인[Acrolein]",
   "cas": "107-02-8",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 20000
  },
  {
   "no": 23,
   "name": "알릴 클로라이드[Allyl chloride]",
   "cas": "107-05-1",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 24,
   "name": "아크릴로니트릴(아크릴로나이트릴)[Acrylonitrile]",
   "cas": "107-13-1",
   "pct": 0.1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 25,
   "name": "에틸렌디아민(에틸렌다이아민)[Ethylenediamine]",
   "cas": "107-15-3",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 20000
  },
  {
   "no": 26,
   "name": "알릴 알콜[Allyl alcohol]",
   "cas": "107-18-6",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 40000
  },
  {
   "no": 27,
   "name": "m-크레졸(m-크레솔)[m-Cresol]",
   "cas": "108-39-4",
   "pct": 5,
   "min": 200,
   "low": 8000,
   "high": 40000
  },
  {
   "no": 28,
   "name": "톨루엔[Toluene]",
   "cas": "108-88-3",
   "pct": 85,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 29,
   "name": "페놀[Phenol]",
   "cas": "108-95-2",
   "pct": 5,
   "min": 200,
   "low": 8000,
   "high": 40000
  },
  {
   "no": 30,
   "name": "n-부틸아민(n-뷰틸아민)[n-Butylamine]",
   "cas": "109-73-9",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 31,
   "name": "트리에틸아민(트라이에틸아민)[Triethylamine]",
   "cas": "121-44-8",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 32,
   "name": "아세트산에틸[Ethyl acetate]",
   "cas": "141-78-6",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 400000
  },
  {
   "no": 33,
   "name": "시안화나트륨(사이안화나트륨)[Sodium cyanide] 다만, 베를린청(Ferric ferrocyanide)ㆍ황혈염(Potassium ferrocyanide)ㆍ적혈염(Potassium ferri-cyanide) 및 그 중 하나를 함유한 혼합물질은 제외",
   "cas": "143-33-9",
   "pct": 1,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 34,
   "name": "에틸렌이민[Ethylenimine]",
   "cas": "151-56-4",
   "pct": 25,
   "min": 25,
   "low": 1000,
   "high": 40000
  },
  {
   "no": 35,
   "name": "톨루엔-2,4-디이소시아네이트[Toluene-2,4-diisocyanate(2,4-TDI)]",
   "cas": "584-84-9",
   "pct": 25,
   "min": 25,
   "low": 1000,
   "high": 20000
  },
  {
   "no": 36,
   "name": "일산화탄소[Carbon monoxide]",
   "cas": "630-08-0",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 20000
  },
  {
   "no": 37,
   "name": "아크릴로일클로라이드[Acryloyl chloride]",
   "cas": "814-68-6",
   "pct": 25,
   "min": 25,
   "low": 1000,
   "high": 40000
  },
  {
   "no": 38,
   "name": "인화 아연[Zinc phosphide]",
   "cas": "1314-84-7",
   "pct": 1,
   "min": 100,
   "low": 4000,
   "high": 20000
  },
  {
   "no": 39,
   "name": "과산화 2-부타논(메틸에틸케톤과산화물) [2-Butanone peroxide, Methyl ethyl ketone peroxide]",
   "cas": "1338-23-4",
   "pct": 25,
   "min": 100,
   "low": 4000,
   "high": 20000
  },
  {
   "no": 40,
   "name": "디이소시안산이소포론(다이아이소사이안산 아이소포론)[Isophorone diisocyanate]",
   "cas": "4098-71-9",
   "pct": 25,
   "min": 25,
   "low": 1000,
   "high": 20000
  },
  {
   "no": 41,
   "name": "나트륨[Sodium]",
   "cas": "7440-23-5",
   "pct": 25,
   "min": 10,
   "low": 400,
   "high": 2000
  },
  {
   "no": 42,
   "name": "염화수소[Hydrogen chloride]",
   "cas": "7647-01-0",
   "pct": 10,
   "min": 20,
   "low": 800,
   "high": 4000,
   "alt": [
    {
     "label": "용액",
     "name": "염화수소 용액",
     "cond": "별표 3 일반기준 가목: 상온ㆍ상압조건에서 성상이 액체인 경우 *표시된 값(용액 줄)을 규정수량으로 한다. 함량기준은 같은 번호의 값과 같다.",
     "min": 200,
     "low": 8000,
     "high": 40000
    }
   ]
  },
  {
   "no": 43,
   "name": "플루오르화수소(플루오린화 수소, 불화수소, 불산)[Hydrogen fluoride]",
   "cas": "7664-39-3",
   "pct": 1,
   "min": 10,
   "low": 400,
   "high": 2000,
   "alt": [
    {
     "label": "용액",
     "name": "플루오린화 수소 용액",
     "cond": "별표 3 일반기준 가목: 상온ㆍ상압조건에서 성상이 액체인 경우 *표시된 값(용액 줄)을 규정수량으로 한다. 함량기준은 같은 번호의 값과 같다.",
     "min": 100,
     "low": 4000,
     "high": 20000
    }
   ]
  },
  {
   "no": 44,
   "name": "암모니아[Ammonia]",
   "cas": "7664-41-7",
   "pct": 10,
   "min": 50,
   "low": 2000,
   "high": 40000,
   "alt": [
    {
     "label": "용액",
     "name": "암모니아 용액",
     "cond": "별표 3 일반기준 가목: 상온ㆍ상압조건에서 성상이 액체인 경우 *표시된 값(용액 줄)을 규정수량으로 한다. 함량기준은 같은 번호의 값과 같다.",
     "min": 500,
     "low": 20000,
     "high": 400000
    }
   ]
  },
  {
   "no": 45,
   "name": "황산[Sulfuric acid]",
   "cas": "7664-93-9",
   "pct": 10,
   "min": 125,
   "low": 5000,
   "high": 400000
  },
  {
   "no": 46,
   "name": "질산[Nitric acid]",
   "cas": "7697-37-2",
   "pct": 10,
   "min": 125,
   "low": 5000,
   "high": 400000,
   "alt": [
    {
     "label": "70% 초과",
     "cond": "원문 표의 함량기준 칸에 '70% 초과'로 적힌 줄: 질산 함량이 70%를 넘으면 이 값을 쓴다(10% 이상 70% 이하는 윗줄).",
     "pctOver": 70,
     "min": 25,
     "low": 1000,
     "high": 20000
    }
   ]
  },
  {
   "no": 47,
   "name": "삼염화인[Phosphorus trichloride]",
   "cas": "7719-12-2",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 20000
  },
  {
   "no": 48,
   "name": "불소[Fluorine]",
   "cas": "7782-41-4",
   "pct": 25,
   "min": 5,
   "low": 400,
   "high": 2000
  },
  {
   "no": 49,
   "name": "염소[Chlorine]",
   "cas": "7782-50-5",
   "pct": 25,
   "min": 10,
   "low": 400,
   "high": 2000
  },
  {
   "no": 50,
   "name": "황화수소[Hydrogen sulfide]",
   "cas": "7783-06-4",
   "pct": 25,
   "min": 10,
   "low": 400,
   "high": 2000
  },
  {
   "no": 51,
   "name": "아르신[Arsine; Arsenic trihydride]",
   "cas": "7784-42-1",
   "pct": 0.1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 52,
   "name": "클로로술폰산(클로로설폰산)[Chlorosulfonic acid]",
   "cas": "7790-94-5",
   "pct": 25,
   "min": 50,
   "low": 4000,
   "high": 20000
  },
  {
   "no": 53,
   "name": "포스핀[Phosphine]",
   "cas": "7803-51-2",
   "pct": 1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 54,
   "name": "옥시염화인[Phosphorus oxychloride]",
   "cas": "10025-87-3",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 55,
   "name": "이산화염소[Chlorine dioxide]",
   "cas": "10049-04-4",
   "pct": 25,
   "min": 5,
   "low": 1000,
   "high": 40000
  },
  {
   "no": 56,
   "name": "디보란(다이보레인)[Diborane]",
   "cas": "19287-45-7",
   "pct": 25,
   "min": 5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 57,
   "name": "산화질소[Nitric oxide]",
   "cas": "10102-43-9",
   "pct": 1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 58,
   "name": "니트로메탄(나이트로메테인)[Nitromethane]",
   "cas": "75-52-5",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 40000
  },
  {
   "no": 59,
   "name": "질산암모늄[Ammonium nitrate]",
   "cas": "6484-52-2",
   "pct": 33,
   "min": 125,
   "low": 5000,
   "high": 60000
  },
  {
   "no": 60,
   "name": "헥사민[Hexamine]",
   "cas": "100-97-0",
   "pct": 25,
   "min": 300,
   "low": 12000,
   "high": 60000
  },
  {
   "no": 61,
   "name": "과산화수소[Hydrogen peroxide]",
   "cas": "7722-84-1",
   "pct": 35,
   "min": 125,
   "low": 5000,
   "high": 60000
  },
  {
   "no": 62,
   "name": "염소산칼륨[Potassium chlorate]",
   "cas": "3811-04-9",
   "pct": 98,
   "min": 50,
   "low": 2000,
   "high": 10000
  },
  {
   "no": 63,
   "name": "질산칼륨[Potassium nitrate]",
   "cas": "7757-79-1",
   "pct": 98,
   "min": 125,
   "low": 5000,
   "high": 60000
  },
  {
   "no": 64,
   "name": "과염소산칼륨[Potassium perchlorate]",
   "cas": "7778-74-7",
   "pct": 98,
   "min": 50,
   "low": 2000,
   "high": 10000
  },
  {
   "no": 65,
   "name": "과망간산칼륨[Potassium permanganate]",
   "cas": "7722-64-7",
   "pct": 98,
   "min": 125,
   "low": 5000,
   "high": 200000
  },
  {
   "no": 66,
   "name": "염소산나트륨[Sodium chlorate]",
   "cas": "7775-09-9",
   "pct": 98,
   "min": 50,
   "low": 2000,
   "high": 10000
  },
  {
   "no": 67,
   "name": "질산나트륨[Sodium nitrate]",
   "cas": "7631-99-4",
   "pct": 98,
   "min": 125,
   "low": 5000,
   "high": 60000
  },
  {
   "no": 68,
   "name": "사린[O-Isopropyl methyl phosphonofiuoridate]",
   "cas": "107-44-8",
   "pct": 1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 69,
   "name": "염화시안[Cyanogen chloride]",
   "cas": "506-77-4",
   "pct": 1,
   "min": 5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 70,
   "name": "니켈카르보닐[Nickel carbonyl]",
   "cas": "13463-39-3",
   "pct": 0.1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 71,
   "name": "모노게르만 또는 사수소화게르마늄[(Germane ; Germanium tetrahydride]",
   "cas": "7782-65-2",
   "pct": 1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 72,
   "name": "테트라플루오로에틸렌[Tetrafluoroethylene]",
   "cas": "116-14-3",
   "pct": 25,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 73,
   "name": "트리플루오로보란(트라이 플루오로 보란)[Trifluoroborane]",
   "cas": "7637-07-2",
   "pct": 1,
   "min": 10,
   "low": 400,
   "high": 2000
  },
  {
   "no": 74,
   "name": "트리클로로붕소[Boron trichloride]",
   "cas": "10294-34-5",
   "pct": 10,
   "min": 10,
   "low": 400,
   "high": 2000
  },
  {
   "no": 75,
   "name": "헥사플루오로-1,3-부타디엔(헥사플루오로-1,3-뷰타다이엔)[Hexafluoro-1,3-butadiene]",
   "cas": "685-63-2",
   "pct": 25,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 76,
   "name": "브롬[Bromine]",
   "cas": "7726-95-6",
   "pct": 1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 77,
   "name": "세렌화수소(셀레늄화 수소)[Hydrogen selenide]",
   "cas": "7783-07-5",
   "pct": 1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 78,
   "name": "이소프렌(아이소프렌)[Isoprene]",
   "cas": "78-79-5",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 40000
  },
  {
   "no": 79,
   "name": "1,1-디클로로에틸렌(1,1-다이클로로에틸렌)[1,1-Dichloroethylene]",
   "cas": "75-35-4",
   "pct": 25,
   "min": 5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 80,
   "name": "헥사메틸디실록산[Hexamethyl disiloxane ; HMDS]",
   "cas": "107-46-0",
   "pct": 25,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 81,
   "name": "펜타카르보닐철[Pentacarbonyl iron]",
   "cas": "13463-40-6",
   "pct": 0.1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 82,
   "name": "오불화브롬[Bromine pentafluoride]",
   "cas": "7789-30-2",
   "pct": 1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 83,
   "name": "염화티오닐(염화싸이오닐)[Thionyl chloride]",
   "cas": "7719-09-7",
   "pct": 25,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 84,
   "name": "사염화타이타늄(사염화타이타늄)[Titanium tetrachloride]",
   "cas": "7550-45-0",
   "pct": 1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 85,
   "name": "클로로피크린(트리클로로니트로메탄)[Chloropicrin; Trichloronitromethane]",
   "cas": "76-06-2",
   "pct": 1,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 86,
   "name": "비닐에틸에테르[Vinyl ethyl ether]",
   "cas": "109-92-2",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 40000
  },
  {
   "no": 87,
   "name": "실란(실레인)[Silane]",
   "cas": "7803-62-5",
   "pct": 10,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 88,
   "name": "디실란(다이실레인)[Disilane]",
   "cas": "1590-87-0",
   "pct": 10,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 89,
   "name": "디클로로실란(다이클로로실레인)[Dichlorosilane]",
   "cas": "4109-96-0",
   "pct": 10,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 90,
   "name": "트리클로로실란(트라이클로로실레인)[Trichlorosilane]",
   "cas": "10025-78-2",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 91,
   "name": "디클로로메틸실란(메틸다이클로로실레인)[Methyldichlorosilane]",
   "cas": "75-54-7",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 92,
   "name": "메틸트리클로로실란(메틸트라이클로로실레인)[Methyltrichlorosilane]",
   "cas": "75-79-6",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 93,
   "name": "트리클로로비닐실란[Trichlorovinylsilane]",
   "cas": "75-94-5",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 94,
   "name": "에틸트리클로로실란[Trichloroethylsilane]",
   "cas": "115-21-9",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 95,
   "name": "테트라메틸실란(테트라메틸 실레인)[Tetramethylsilane]",
   "cas": "75-76-3",
   "pct": 25,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 96,
   "name": "테트라클로로실리콘(테트라클로로실리콘)[Silicon Tetrachloride]",
   "cas": "10026-04-7",
   "pct": 10,
   "min": 7.5,
   "low": 300,
   "high": 1500
  },
  {
   "no": 97,
   "name": "테트라플루오로실리콘[Silicon tetrafluoride]",
   "cas": "7783-61-1",
   "pct": 1,
   "min": 5,
   "low": 200,
   "high": 1000
  },
  {
   "no": 98,
   "name": "자일렌[Xylene]",
   "cas": "1330-20-7, 95-47-6, 106-42-3, 108-38-3",
   "pct": 85,
   "min": 400,
   "low": 20000,
   "high": 400000
  },
  {
   "no": 99,
   "name": "스티렌[Styrene; Ethenylbenzene; Vinylbenzene]",
   "cas": "100-42-5",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 200000
  },
  {
   "no": 100,
   "name": "1,3-부타디엔[1,3-Butadiene]",
   "cas": "106-99-0",
   "pct": 25,
   "min": 50,
   "low": 2000,
   "high": 50000
  }
 ],
 "accidentSameInNext": true,
 "hazard": [
  {
   "no": 1,
   "noNext": 1,
   "id": "97-1-1",
   "name": "과산화 나트륨 [Sodium peroxide]",
   "cas": "1313-60-6",
   "pct": 5,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 5, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 2,
   "noNext": 2,
   "id": "97-1-2",
   "name": "과산화 수소 [Hydrogen peroxide]",
   "cas": "7722-84-1",
   "pct": 6,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 6, "min": 125, "low": 5000, "high": 200000 }
   ],
   "accidentNo": 61
  },
  {
   "no": 3,
   "noNext": 3,
   "id": "97-1-3",
   "name": "과산화 우레아 [Urea peroxide]",
   "cas": "124-43-6",
   "pct": 17,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 17, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 4,
   "noNext": 4,
   "id": "97-1-4",
   "name": "구아자틴 염류 [Guazatine salts]",
   "cas": null,
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성,생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 5,
   "noNext": 5,
   "id": "97-1-4",
   "name": "구아자틴 [Guazatine]",
   "cas": "13516-27-3, 108173-90-6",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 6,
   "noNext": 6,
   "id": "97-1-5",
   "name": "글루타르알데히드 [Glutaraldehyde]",
   "cas": "111-30-8",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 7,
   "noNext": 7,
   "id": "97-1-6",
   "name": "글리시딜 아크릴산 [Glycidyl acrylate]",
   "cas": "106-90-1",
   "pct": 10,
   "min": 400,
   "low": 20000,
   "high": 250000,
   "rows": [
    { "cls": "급성", "pct": 10, "min": 400, "low": 20000, "high": 250000 }
   ]
  },
  {
   "no": 8,
   "noNext": 8,
   "id": "97-1-7",
   "name": "나트륨 [Sodium]",
   "cas": "7440-23-5",
   "pct": 25,
   "min": 10,
   "low": 400,
   "high": 2000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 10, "low": 400, "high": 2000 }
   ],
   "accidentNo": 41
  },
  {
   "no": 9,
   "noNext": 9,
   "id": "97-1-8",
   "name": "날레드 [Naled]",
   "cas": "300-76-5",
   "pct": null,
   "pctNote": "급성 25% / 생태 1%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 10,
   "noNext": 10,
   "id": "97-1-9",
   "name": "납과 그 화합물. 다만, 본 고시에서 별도로 규정한 것은 제외 [Lead and its compounds, with the exception of those specified elsewhere in this notice.]",
   "cas": null,
   "pct": null,
   "pctNote": "만성 0.3% / 생태 25%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 11,
   "noNext": 11,
   "id": "97-1-9",
   "name": "무기 납화합물. 다만, 본 고시에서 별도로 규정한 것은 제외 [Inorganic lead compounds, with the exception of those specified elsewhere in this notice]",
   "cas": null,
   "pct": null,
   "pctNote": "만성 0.3% / 생태 25%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 12,
   "noNext": 12,
   "id": "97-1-9",
   "name": "아지드화납 [Lead azide]",
   "cas": "13424-46-9",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 25%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 25, "min": 50, "low": 2000, "high": 50000 }
   ]
  },
  {
   "no": 13,
   "noNext": 13,
   "id": "97-1-9",
   "name": "스티핀산납 [Lead styphinate; Lead 2,4,6-trinitroresorcinoxide]",
   "cas": "15245-44-0",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 25%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 25, "min": 50, "low": 2000, "high": 50000 }
   ]
  },
  {
   "no": 14,
   "noNext": 14,
   "id": "97-1-9",
   "name": "납(입자지름≥1mm) [Lead(particle diameter ≥1mm)]",
   "cas": "7439-92-1",
   "pct": 0.3,
   "min": 1000,
   "low": 40000,
   "high": null,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 15,
   "noNext": 15,
   "id": "97-1-9",
   "name": "아세트산납 [Lead acetate]",
   "cas": "301-04-2, 1335-32-6",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 16,
   "noNext": 16,
   "id": "97-1-9",
   "name": "2-에틸헥산산 납 [Lead 2-ethylhexanoate]",
   "cas": "301-08-6",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 17,
   "noNext": 17,
   "id": "97-1-9",
   "name": "스테아린산 납 [Lead stearate]",
   "cas": "1072-35-1",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 18,
   "noNext": 18,
   "id": "97-1-9",
   "name": "디옥소비스(스테아레이토) 트리리드 [Dioxobis(stearato)trilead]",
   "cas": "12578-12-0",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 19,
   "noNext": 19,
   "id": "97-1-9",
   "name": "지방산(C=16~18) 납 [Fatty acids, C16-18-lead salts]",
   "cas": "91031-62-8",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 20,
   "noNext": 20,
   "id": "97-1-9",
   "name": "납(입자지름<1mm) [Lead(particle diameter <1 mm)]",
   "cas": "7439-92-1",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 21,
   "noNext": 21,
   "id": "97-1-9",
   "name": "산화납(오렌지 리드) [Lead oxide (Orange lead)]",
   "cas": "1314-41-6",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 22,
   "noNext": 22,
   "id": "97-1-9",
   "name": "산화납 [Lead monoxide]",
   "cas": "1317-36-8",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 23,
   "noNext": 23,
   "id": "97-1-9",
   "name": "피그먼트 옐로우 34 [C.I. Pigment yellow 34; Lead sulfochromate yellow]",
   "cas": "1344-37-2",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 24,
   "noNext": 24,
   "id": "97-1-9",
   "name": "질산납 [Lead dinitrate]",
   "cas": "10099-74-8",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 25,
   "noNext": 25,
   "id": "97-1-9",
   "name": "사산화 오납 황산염 [Pentalead tetraoxide sulfate]",
   "cas": "12065-90-6",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 26,
   "noNext": 26,
   "id": "97-1-9",
   "name": "산화납 황산염 [Lead oxide sulfate]",
   "cas": "12202-17-4",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 27,
   "noNext": 27,
   "id": "97-1-9",
   "name": "피그먼트 레드 104 [C.I. Pigment red 104; Lead chromate molybdate sulfate red]",
   "cas": "12656-85-8",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 28,
   "noNext": 28,
   "id": "97-1-9",
   "name": "황산납, 사염기성 [Lead sulfate, tetrabasic]",
   "cas": "52732-72-6",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 29,
   "noNext": 30,
   "id": "97-1-9",
   "name": "산화납 아인산염 [Lead oxide phosphonate]",
   "cas": "12141-20-7",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 30,
   "noNext": 31,
   "id": "97-1-9",
   "name": "테트라플루오르 붕산 납 [Lead bis(tetrafluoroborate)]",
   "cas": "13814-96-5",
   "pct": null,
   "pctNote": "급성 10% / 만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 10, "min": 400, "low": 20000, "high": 250000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 31,
   "noNext": 32,
   "id": "97-1-10",
   "name": "니켈 카르보닐 [Nickel carbonyl]",
   "cas": "13463-39-3",
   "pct": null,
   "pctNote": "급성 1% / 만성 0.1% / 생태 25%",
   "min": 7.5,
   "low": 300,
   "high": 1500,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 7.5, "low": 300, "high": 1500 },
    { "cls": "만성", "pct": 0.1, "min": 7.5, "low": 300, "high": 1500 },
    { "cls": "생태", "pct": 25, "min": 7.5, "low": 300, "high": 1500 }
   ],
   "accidentNo": 70
  },
  {
   "no": 32,
   "noNext": 33,
   "id": "97-1-11",
   "name": "니코틴 염류 [Nicotine, salts]",
   "cas": null,
   "pct": 1,
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 33,
   "noNext": 34,
   "id": "97-1-11",
   "name": "니코틴 [Nicotine]",
   "cas": "54-11-5",
   "pct": 1,
   "min": 50,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 34,
   "noNext": 35,
   "id": "97-1-12",
   "name": "니트로벤젠 [Nitrobenzene]",
   "cas": "98-95-3",
   "pct": null,
   "pctNote": "급성 25% / 만성 0.3%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 125, "low": 5000, "high": 40000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null }
   ],
   "accidentNo": 19
  },
  {
   "no": 35,
   "noNext": 36,
   "id": "97-1-13",
   "name": "다이아미다포스 [Diamidafos]",
   "cas": "1754-58-1",
   "pct": 1,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 36,
   "noNext": 37,
   "id": "97-1-14",
   "name": "다이아지논 [Diazinon]",
   "cas": "333-41-5",
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성,생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 37,
   "noNext": 38,
   "id": "97-1-15",
   "name": "다이아펜티유론 [Diafenthiuron]",
   "cas": "80060-09-9",
   "pct": null,
   "pctNote": "급성 25% / 생태 1%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 38,
   "noNext": 39,
   "id": "97-1-16",
   "name": "다이알리포스 [Dialifos]",
   "cas": "10311-84-9",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 },
    { "cls": "생태", "pct": 2.5, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 39,
   "noNext": 40,
   "id": "97-1-17",
   "name": "더불유에스시피 [WSCP]",
   "cas": "31512-74-0",
   "pct": 2.5,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 40,
   "noNext": 41,
   "id": "97-1-18",
   "name": "데카메트린 [Decamethrin]",
   "cas": "52918-63-5",
   "pct": null,
   "pctNote": "급성 25% / 생태 1%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 41,
   "noNext": 42,
   "id": "97-1-19",
   "name": "도딘 [Dodine]",
   "cas": "2439-10-3",
   "pct": 25,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 42,
   "noNext": 43,
   "id": "97-1-20",
   "name": "드라족솔론 [Drazoxolon]",
   "cas": "5707-69-7",
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성,생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 43,
   "noNext": 44,
   "id": "97-1-21",
   "name": "디-n-부틸아민 [Di-n-butylamine]",
   "cas": "111-92-2",
   "pct": 1,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 44,
   "noNext": 45,
   "id": "97-1-22",
   "name": "디넥스 [Dinex]",
   "cas": "131-89-5",
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성,생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 45,
   "noNext": 46,
   "id": "97-1-23",
   "name": "디노브톤 [Dinobuton]",
   "cas": "973-21-7",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 2.5, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 46,
   "noNext": 47,
   "id": "97-1-24",
   "name": "디노셉 [Dinoseb]",
   "cas": "88-85-7",
   "pct": null,
   "pctNote": "급성 1% / 만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 47,
   "noNext": 48,
   "id": "97-1-25",
   "name": "디노캅 [Dinocap]",
   "cas": "39300-45-3",
   "pct": null,
   "pctNote": "급성,생태 1% / 만성 0.3%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null }
   ]
  },
  {
   "no": 48,
   "noNext": 49,
   "id": "97-1-26",
   "name": "디노텁 [Dinoterb]",
   "cas": "1420-07-1",
   "pct": null,
   "pctNote": "급성,생태 1% / 만성 0.3%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null }
   ]
  },
  {
   "no": 49,
   "noNext": 50,
   "id": "97-1-27",
   "name": "디디티 [DDT]",
   "cas": "50-29-3",
   "pct": null,
   "pctNote": "급성 25% / 만성 10% / 생태 1%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "만성", "pct": 10, "min": 500, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 50,
   "noNext": 51,
   "id": "97-1-28",
   "name": "디메탄 [Dimetan]",
   "cas": "122-15-6",
   "pct": 25,
   "min": 400,
   "low": 40000,
   "high": 500000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 40000, "high": 500000 }
   ]
  },
  {
   "no": 51,
   "noNext": 52,
   "id": "97-1-29",
   "name": "디메토에이트 [Dimethoate]",
   "cas": "60-51-5",
   "pct": 1,
   "min": 400,
   "low": 20000,
   "high": 500000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 500000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 52,
   "noNext": 53,
   "id": "97-1-30",
   "name": "디메톤-S-메틸술폰 [Demeton-S-methylsulfone]",
   "cas": "17040-19-6",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 53,
   "noNext": 54,
   "id": "97-1-31",
   "name": "디메톤-메틸 [Demeton-methyl]",
   "cas": "8022-00-2",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 },
    { "cls": "생태", "pct": 2.5, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 54,
   "noNext": 55,
   "id": "97-1-32",
   "name": "디메톤 [Demeton]",
   "cas": "8065-48-3",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 },
    { "cls": "생태", "pct": 2.5, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 55,
   "noNext": 56,
   "id": "97-1-33",
   "name": "디메틸란 [Dimetilan]",
   "cas": "644-64-4",
   "pct": 1,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 56,
   "noNext": 57,
   "id": "97-1-34",
   "name": "디메틸빈포스 [Dimethylvinphos]",
   "cas": "2274-67-1",
   "pct": 25,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 57,
   "noNext": 58,
   "id": "97-1-35",
   "name": "디메폭스 [Dimefox]",
   "cas": "115-26-4",
   "pct": 1,
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 58,
   "noNext": 59,
   "id": "97-1-36",
   "name": "디브롬화 디콰이트 [Diquat dibromide]",
   "cas": "85-00-7",
   "pct": null,
   "pctNote": "급성,생태 1% / 만성 10%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "만성", "pct": 10, "min": 125, "low": 5000, "high": 200000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 59,
   "noNext": 60,
   "id": "97-1-37",
   "name": "디술포톤 [Disulfoton]",
   "cas": "298-04-4",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 20000,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 25, "low": 1000, "high": 20000 }
   ]
  },
  {
   "no": 60,
   "noNext": 61,
   "id": "97-1-38",
   "name": "디에스피 [DSP]",
   "cas": "3078-97-5",
   "pct": 1,
   "min": 400,
   "low": 40000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 40000, "high": 400000 }
   ]
  },
  {
   "no": 61,
   "noNext": 62,
   "id": "97-1-39",
   "name": "디엔오시 염류 [DNOC, salts]",
   "cas": null,
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 62,
   "noNext": 63,
   "id": "97-1-39",
   "name": "디엔오시 [DNOC]",
   "cas": "534-52-1",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 63,
   "noNext": 64,
   "id": "97-1-39",
   "name": "디엔오시 나트륨 [DNOC sodium salt]",
   "cas": "2312-76-7",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 64,
   "noNext": 65,
   "id": "97-1-39",
   "name": "디엔오시 암모늄 [DNOC ammoium salt]",
   "cas": "2980-64-5",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 65,
   "noNext": 66,
   "id": "97-1-39",
   "name": "디엔오시 칼륨 [DNOC Pottasium salt]",
   "cas": "5787-96-2",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 66,
   "noNext": 67,
   "id": "97-1-40",
   "name": "디엘드린 [Dieldrin]",
   "cas": "60-57-1",
   "pct": null,
   "pctNote": "급성,생태 1% / 만성 10%",
   "min": 25,
   "low": 1000,
   "high": 20000,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 25, "low": 1000, "high": 20000 },
    { "cls": "만성", "pct": 10, "min": 25, "low": 1000, "high": 20000 }
   ]
  },
  {
   "no": 67,
   "noNext": 68,
   "id": "97-1-41",
   "name": "디엠에이비 [DMAB]",
   "cas": "74-94-2",
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 500000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 20000, "high": 500000 }
   ]
  },
  {
   "no": 68,
   "noNext": 69,
   "id": "97-1-42",
   "name": "디옥사벤조포스 [Dioxabenzofos]",
   "cas": "3811-49-2",
   "pct": 10,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 10, "min": 125, "low": 5000, "high": 200000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 69,
   "noNext": 70,
   "id": "97-1-43",
   "name": "디옥사캅 [Dioxacarb]",
   "cas": "6988-21-2",
   "pct": 1,
   "min": 400,
   "low": 40000,
   "high": 400000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 400, "low": 40000, "high": 400000 }
   ]
  },
  {
   "no": 70,
   "noNext": 71,
   "id": "97-1-44",
   "name": "디옥사티온 [Dioxathion]",
   "cas": "78-34-2",
   "pct": 1,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 71,
   "noNext": 72,
   "id": "97-1-45",
   "name": "디이소시안산이소포론 [Isophoronediisocyanate]",
   "cas": "4098-71-9",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 20000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 25, "low": 1000, "high": 20000 }
   ],
   "accidentNo": 40
  },
  {
   "no": 72,
   "noNext": 73,
   "id": "97-1-46",
   "name": "디이소시안산 헥사메틸렌 [Hexamethylene diisocyanate]",
   "cas": "822-06-0",
   "pct": 1,
   "min": 25,
   "low": 1000,
   "high": 20000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 25, "low": 1000, "high": 20000 }
   ]
  },
  {
   "no": 73,
   "noNext": 74,
   "id": "97-1-47",
   "name": "디코폴 [Dicofol]",
   "cas": "115-32-2",
   "pct": 25,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 74,
   "noNext": 75,
   "id": "97-1-48",
   "name": "디크로토포스 [Dicrotophos]",
   "cas": "141-66-2",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 25,
   "low": 1000,
   "high": 20000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 25, "low": 1000, "high": 20000 },
    { "cls": "생태", "pct": 2.5, "min": 25, "low": 1000, "high": 20000 }
   ]
  },
  {
   "no": 75,
   "noNext": 76,
   "id": "97-1-49",
   "name": "디클로로아세트산 [Dichloroacetic acid]",
   "cas": "79-43-6",
   "pct": 5,
   "min": 400,
   "low": 20000,
   "high": 250000,
   "rows": [
    { "cls": "급성", "pct": 5, "min": 400, "low": 20000, "high": 250000 }
   ]
  },
  {
   "no": 76,
   "noNext": 77,
   "id": "97-1-50",
   "name": "디클로르보스 [Dichlorvos]",
   "cas": "62-73-7",
   "pct": 1,
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성,생태", "pct": 1, "min": 125, "low": 5000, "high": 200000 }
   ]
  },
  {
   "no": 77,
   "noNext": 78,
   "id": "97-1-51",
   "name": "디클로펜티온 [Dichlofenthion]",
   "cas": "97-17-6",
   "pct": 25,
   "min": 400,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "급성,생태", "pct": 25, "min": 400, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 78,
   "noNext": 79,
   "id": "97-1-52",
   "name": "디티아논 [Dithianone]",
   "cas": "3347-22-6",
   "pct": null,
   "pctNote": "급성 1% / 생태 25%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 25, "min": 125, "low": 5000, "high": 200000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 79,
   "noNext": 80,
   "id": "97-1-53",
   "name": "디티오피르 [Dithiopyr]",
   "cas": "97886-45-8",
   "pct": 25,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 80,
   "noNext": 81,
   "id": "97-1-54",
   "name": "디파시논 [Diphacinone]",
   "cas": "82-66-6",
   "pct": null,
   "pctNote": "급성 1% / 만성 10%",
   "min": 50,
   "low": 2000,
   "high": 100000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 50, "low": 2000, "high": 100000 },
    { "cls": "만성", "pct": 10, "min": 50, "low": 2000, "high": 100000 }
   ]
  },
  {
   "no": 81,
   "noNext": 82,
   "id": "97-1-55",
   "name": "디페나쿰 [Difenacoum]",
   "cas": "56073-07-5",
   "pct": null,
   "pctNote": "급성 1% / 만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 100, "low": 4000, "high": 200000 },
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 100, "low": 4000, "high": 200000 }
   ]
  },
  {
   "no": 82,
   "noNext": 83,
   "id": "97-1-56",
   "name": "디페노코나졸 [Difenoconazole]",
   "cas": "119446-68-3",
   "pct": 25,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 83,
   "noNext": 84,
   "id": "97-1-57",
   "name": "라살로시드 염류 [Lasalocid, salts]",
   "cas": null,
   "pct": 25,
   "min": 400,
   "low": 40000,
   "high": 500000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 40000, "high": 500000 }
   ]
  },
  {
   "no": 84,
   "noNext": 85,
   "id": "97-1-57",
   "name": "라살로시드 [Lasalocid]",
   "cas": "25999-31-9",
   "pct": 25,
   "min": 400,
   "low": 40000,
   "high": 500000,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 40000, "high": 500000 }
   ]
  },
  {
   "no": 85,
   "noNext": 86,
   "id": "97-1-58",
   "name": "레스메트린 [Resmethrin]",
   "cas": "10453-86-8",
   "pct": 1,
   "min": 500,
   "low": 20000,
   "high": 400000,
   "rows": [
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ]
  },
  {
   "no": 86,
   "noNext": 87,
   "id": "97-1-59",
   "name": "렙토포스 [Leptophos]",
   "cas": "21609-90-5",
   "pct": null,
   "pctNote": "급성 1% / 생태 2.5%",
   "min": 125,
   "low": 5000,
   "high": 200000,
   "rows": [
    { "cls": "급성", "pct": 1, "min": 125, "low": 5000, "high": 200000 },
    { "cls": "생태", "pct": 2.5, "min": 125, "low": 5000, "high": 200000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 87,
   "noNext": 88,
   "id": "97-1-60",
   "name": "로테논 [Rotenone]",
   "cas": "83-79-4",
   "pct": null,
   "pctNote": "급성 25% / 생태 1%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "급성", "pct": 25, "min": 400, "low": 20000, "high": 400000 },
    { "cls": "생태", "pct": 1, "min": 500, "low": 20000, "high": 400000 }
   ],
   "alt": [
    {
     "label": "저확산",
     "cond": "별표 2 일반기준 다목: 취급하는 과정에서 성상이 액체나 고체인 경우 이 값을 규정수량으로 하고, 함량기준은 급성·만성·생태 함량 중 가장 낮은 것으로 적용한다. 상위 규정수량 없음(별표 4 비고 3 참고).",
     "min": 10000,
     "low": 400000,
     "high": null
    }
   ]
  },
  {
   "no": 88,
   "noNext": null,
   "id": "97-1-61",
   "name": "리누론 [Linuron]",
   "cas": "330-55-2",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 25%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 25, "min": 500, "low": 20000, "high": 400000 }
   ]
  }
 ],
 "hazardVersion": "제2026-4호(2026-05-06 시행) 기준 연번. noNext는 제2026-20호(2026-12-19 시행) 연번(88번은 새 판에서 읽지 못해 null).",
 "hazardReadUpTo": 88,
 "hazardReadUpToNext": 88,
 "hazardTotal": null,
 "hazardTotalNote": "전체 건수 미확인. 일반기준이 '제557호'를 언급하므로 557건 이상. 쪽 이미지는 현행본 56장, 시행 예정본 58장.",
 "hazardNextAdded": [
  {
   "noNext": 29,
   "id": "97-1-9",
   "name": "황산납 [Lead sulfate]",
   "cas": "7446-14-2",
   "pct": null,
   "pctNote": "만성 0.3% / 생태 2.5%",
   "min": null,
   "low": null,
   "high": null,
   "byClass": true,
   "rows": [
    { "cls": "만성", "pct": 0.3, "min": 1000, "low": 40000, "high": null },
    { "cls": "생태", "pct": 2.5, "min": 500, "low": 20000, "high": 400000 }
   ],
   "effectiveFrom": "2026-12-19"
  }
 ],
 "hazardGeneral": [
  "가. 유해화학물질 중 사고대비물질에 해당하는 경우에는 별표 3의 사고대비물질별 규정수량을 적용한다.",
  "나. 표의 제282호, 제557호의 물질은 상온ㆍ상압조건에서 성상이 액체인 경우 용액 구분으로 표시된 값을 규정수량으로 하고, 함량기준은 인체급성유해성, 인체만성유해성, 생태유해성 물질별 함량 중 가장 낮은 것으로 적용한다.",
  "다. 표의 규정수량 중 저확산 구분으로 표시된 값은 해당물질을 취급하는 과정에서 그 성상이 액체나 고체인 경우 그 해당물질의 규정수량으로 하고, 함량기준은 인체급성유해성, 인체만성유해성, 생태유해성 물질별 함량 중 가장 낮은 것으로 적용한다."
 ],
 "groups": [
  {
   "category": "급성 유해성",
   "group": "급성독성 (흡입)",
   "tier": "구분1",
   "low": 1000,
   "high": 20000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (흡입)",
   "tier": "구분2",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (흡입)",
   "tier": "구분3",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경피)",
   "tier": "구분1",
   "low": 2000,
   "high": 100000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경피)",
   "tier": "구분2",
   "low": 20000,
   "high": 400000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경피)",
   "tier": "구분3",
   "low": 20000,
   "high": 500000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경구)",
   "tier": "구분1",
   "low": 4000,
   "high": 200000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경구)",
   "tier": "구분2",
   "low": 40000,
   "high": 400000
  },
  {
   "category": "급성 유해성",
   "group": "급성독성 (경구)",
   "tier": "구분3",
   "low": 40000,
   "high": 500000
  },
  {
   "category": "급성 유해성",
   "group": "특정표적장기독성(1회 노출)",
   "tier": "구분1",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "급성 유해성",
   "group": "피부부식성(1,1A)",
   "tier": "구분1",
   "low": 20000,
   "high": 250000
  },
  {
   "category": "급성 유해성",
   "group": "피부부식성(1B,1C)",
   "tier": "구분1",
   "low": 40000,
   "high": 500000
  },
  {
   "category": "만성 유해성",
   "group": "특정표적장기독성(반복노출)",
   "tier": "구분1",
   "low": 40000,
   "high": null
  },
  {
   "category": "만성 유해성",
   "group": "발암성물질C",
   "tier": "구분1",
   "low": 40000,
   "high": null
  },
  {
   "category": "만성 유해성",
   "group": "생식세포변이원성 물질M",
   "tier": "구분1",
   "low": 40000,
   "high": null
  },
  {
   "category": "만성 유해성",
   "group": "생식독성물질R",
   "tier": "구분1",
   "low": 40000,
   "high": null
  },
  {
   "category": "물리·화학적 위험성",
   "group": "폭발성 물질",
   "tier": "구분1",
   "low": 2000,
   "high": 50000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "폭발성 물질",
   "tier": "구분2",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "폭발성 물질",
   "tier": "구분3",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성 가스",
   "tier": "구분1",
   "low": 2000,
   "high": 50000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성 가스",
   "tier": "구분2",
   "low": 2000,
   "high": 50000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성 액체",
   "tier": "구분1",
   "low": 2000,
   "high": 50000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성 액체",
   "tier": "구분2",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성 액체",
   "tier": "구분3",
   "low": 20000,
   "high": 400000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "자기반응성, 유기과산화물",
   "tier": "구분1",
   "low": 2000,
   "high": 50000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "자기반응성, 유기과산화물",
   "tier": "구분2",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "자기반응성, 유기과산화물",
   "tier": "구분3",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "자연발화성 액체 및 고체",
   "tier": "구분1",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "산화성 액체 및 고체 (구분1~3) 산화성 가스(구분1)",
   "tier": "구분1",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "산화성 액체 및 고체 (구분1~3) 산화성 가스(구분1)",
   "tier": "구분2",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "산화성 액체 및 고체 (구분1~3) 산화성 가스(구분1)",
   "tier": "구분3",
   "low": 5000,
   "high": 200000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "인화성고체",
   "tier": "구분1",
   "low": 400000,
   "high": null
  },
  {
   "category": "물리·화학적 위험성",
   "group": "자기발열성물질",
   "tier": "구분1",
   "low": 400000,
   "high": null
  },
  {
   "category": "물리·화학적 위험성",
   "group": "금속부식성 물질",
   "tier": "구분1",
   "low": 40000,
   "high": 500000
  },
  {
   "category": "물리·화학적 위험성",
   "group": "물 반응성",
   "tier": "구분1",
   "low": 20000,
   "high": 500000
  },
  {
   "category": "생태유해성",
   "group": "수생독성 급성",
   "tier": "구분1",
   "low": 20000,
   "high": 400000
  },
  {
   "category": "생태유해성",
   "group": "수생독성 만성",
   "tier": "구분1",
   "low": 40000,
   "high": 500000
  }
 ],
 "groupsNote": "별표 1(유해ㆍ위험성 그룹별, 원문 단위 톤 → kg). 별표 2·3에 물질별 값이 있으면 그 값이 우선(제3조제1호 단서). 비고 2: 2가지 이상의 유해성 그룹을 가진 경우 가장 작은 수량을 적용. high가 null이면 원문 '-'(상위 규정수량 없음). 최하위 규정수량은 별표 1에 없다.",
 "rules": [
  "최대보유량은 사업장 안에서 그 물질을 취급하는 모든 제조ㆍ사용ㆍ보관ㆍ저장시설에 어느 순간 최대로 머물 수 있는 양을 합한 값이다(제2조제2호, 별표 4 제1호). 탱크로리 등 운송ㆍ운반차량, 사외배관, 취급중단을 신고한 시설은 뺀다.",
  "물질별 최대보유량을 그 물질의 규정수량(최하위ㆍ하위ㆍ상위)과 비교해 화학물질관리법 적용 여부를 확인한다(제4조제2호). 구간은 최하위 미만 / 최하위 이상~하위 미만 / 하위 이상~상위 미만 / 상위 이상으로 본다.",
  "규정수량은 사고대비물질이면 별표 3, 그 밖의 인체등유해성물질이면 별표 2, 둘 다 물질별 값이 없으면 별표 1의 유해성 그룹 값을 쓴다(제3조, 별표 2 일반기준 가목). 그룹이 2가지 이상이면 가장 작은 수량을 쓴다(별표 1 비고 2).",
  "함량기준(% 이상)에 못 미치는 혼합물은 그 물질의 규정수량 대상이 아니다. 함량기준 이상인 혼합물은 순물질 양이 아니라 혼합물 전체 양으로 계산한다(별표 4 비고 2).",
  "취급시설별 양은 설계용량에 상온 비중을 곱해 구하는 것이 원칙이다. 저장탱크는 설계용량×비중, 보관시설은 보관 구획도 기준(일일최대보관량 이상)으로 잡는다(별표 4 제1호ㆍ제3호).",
  "염화수소ㆍ플루오르화수소ㆍ암모니아(별표 3 제42~44호)는 상온ㆍ상압에서 액체이면 '용액' 값을 쓴다. 질산(제46호)은 함량 70% 초과이면 더 작은 값을 쓴다.",
  "보관시설만 운영하는 사업장은 모든 보관물질이 각각 최하위 규정수량 미만이어도 R = Σ(물질별 최대보유량 ÷ 그 물질의 최하위 규정수량)을 구해 R이 1 미만일 때만 최하위 미만으로 본다(별표 4 제3호 다목).",
  "'저확산' 값(하위 400톤, 상위 없음)은 취급 중 성상이 액체나 고체일 때 쓴다. 저확산 물질만 취급하면 그 양으로, 다른 유해화학물질과 같이 취급하면 상위 규정수량이 정해진 물질로 최대보유량을 산정한다(별표 2 일반기준 다목, 별표 4 비고 3)."
 ]
};
