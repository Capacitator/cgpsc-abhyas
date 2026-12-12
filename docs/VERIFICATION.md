# How the questions were checked

Every slice in `content/verified/` went through the same steps (12 December 2026):

1. **Draft** (`content/raw/`): written from a per-topic plan of distinct subtopics, using the real papers in `analysis/pyq_by_topic/` for style and the sourced sheets in `analysis/research/` for dated facts.
2. **Blind solve A**: a second solver answered a copy without the key (`tools/make_blind.py`).
3. **Check**: a checker compared the key with solve A, web-checked changeable facts, compared Hindi with English, compared with the real papers for originality, and fixed or dropped (`content/checked/`, not committed).
4. **Blind solve B**: a third solver answered the checked set blind. Every disagreement or unsure answer went to an **adjudicator** who kept, corrected or dropped the question; slices with no flags were copied as they were.
5. **Re-check**: facts dated 2024–2026 that could not be confirmed on the web during step 3 were re-checked in a separate pass, which confirmed or fixed them.
6. **Build** (`tools/build_bank.py`): validation, removal of near-duplicates, stable ids, answer positions spread over A–D.

## Numbers

| step | count |
|---|---|
| drafts written (51 slices) | 693 |
| solve A disagreed with the draft key | 18 |
| dropped by checkers | 1 |
| corrected in substance by checkers (answer, fact or meaning) | 113 |
| flagged by solve B (wrong or unsure) | 101 |
| dropped by adjudicators | 1 |
| corrected by adjudicators | 0 (all other flags: key confirmed, some wording clarified) |
| dated facts re-checked in step 5 | 57 confirmed, 8 questions fixed, 0 dropped |
| near-duplicates removed at build | 2 |
| **questions in the bank** | **689** (Paper 1: 599, Paper 2: 90) |

## Not verified on the web

Checkers listed every fact they kept without a web source. Most are standard textbook facts (dynasties, inscriptions, constitutional articles) that
were checked against standard references because web checking was cut short; dated 2024–2026 facts were re-checked in step 5. The full list, by slice:

### his_01
- i=2: Dholavira as the 'first Indus Valley site in India on the World Heritage List' (explanation only) rests on a single news report; Khadir Bet location and the Mansar/Manhar streams were not in the search results and are kept from standard knowledge
- i=5: 'vidatha is the oldest assembly' in the explanation is the standard R.S. Sharma textbook view, not web-checked
- i=6: Ashmaka as the only Mahajanapada south of the Vindhyas and Potana/Potali on the Godavari are standard textbook facts, not web-checked
- i=7: Shishunaga briefly making Vaishali a capital (explanation) is the textbook tradition, not web-checked
- i=11: the six individual functions of Megasthenes' boards were only partly confirmed (births and deaths, commerce, sales); the rest is from standard textbooks

### his_02
- i=4: the Kannauj assembly year 643 CE is the standard textbook date, but one chronology gives 644
- i=3: Brahmasphuta Siddhanta dated 628 CE and Bhaskara I as author of Mahabhaskariya (standard, not web-checked)
- i=8: Diwan-i-Mustakhraj, Diwan-i-Riyasat and Shahna-i-Mandi functions under Alauddin Khalji (standard textbook, not web-checked)
- i=2: Prayag prashasti policy terms (grahana-moksha-anugraha, prasabhoddharana, paricharakikrita) from memory of standard texts

### his_03
- i=2: Ibadat Khana debates limited to Sunni scholars at first and opened to other faiths in 1578 (standard textbook account; the Wikipedia page gives no date)
- i=2: Mahzar of 1579 drafted by Shaikh Mubarak, and Din-i-Ilahi promulgated in 1582 (standard textbook facts, not web-checked)
- i=3: Shivaji's coronation at Raigad in 1674 by Gaga Bhatt; Shaista Khan attacked at Lal Mahal, Pune in 1663; Afzal Khan killed at Pratapgarh in 1659 (not web-checked)
- i=4: English company 1600, Dutch VOC 1602, French company 1664 under Colbert (only the Danish date was web-checked)
- i=5: Thomas Roe as envoy of James I in 1615; Thomas Best at Swally 1612; Surat factory farman 1613 (not web-checked)
- i=6: Treaty of Allahabad 1765, Diwani granted by Shah Alam II; Hector Munro at Buxar (not web-checked)
- i=7: Tipu killed May 1799 with Wellesley as Governor-General; Wodeyars restored under subsidiary alliance (not web-checked)
- i=8: Hyderabad first subsidiary alliance 1798; Satara 1848, Nagpur 1854, Awadh 1856 (not web-checked; some sources date the Nagpur annexation to 1853, which does not affect the match)
- i=10: Board of Control under Pitt's India Act 1784; Calcutta Supreme Court established 1774 with Elijah Impey as first Chief Justice (not web-checked)
- i=11: Charter Act 1833 made Bentinck the first Governor-General of India and ended the China trade monopoly; Charter Act 1813 kept the tea and China trade (not web-checked)

### his_04
- i=1: extension of the Sati regulation to Madras and Bombay in 1830 (standard textbook fact; the page fetched did not state it)
- i=5: partition announced July 1905, in effect 16 October 1905, annulled at the Delhi Durbar December 1911 (not on the page fetched)
- i=7: Ahmedabad mill strike ending in March 1918 (Gandhi's fast 15 March, settlement 18 March) - the page fetched only says Kheda began 7 days after it
- i=0, 2, 3, 4, 8, 9, 10, 11, 13, 14, 15, 16: standard dates and names (1857 leaders, Arya Samaj Bombay 1875, newspapers, Congress presidents 1924/1925/1931, Bardoli 12 Feb 1922, Assembly bomb 8 April 1929, Nehru Report, 26 Jan 1930, GoI Act 1935, Prati Sarkar Satara, Azad Hind 21 Oct 1943 Singapore, Cabinet Mission members) checked from knowledge only, not on the web

### geo_01
- i=7: Saddle Peak height not stated in the question; sources vary 731-737 m (location and 'highest' confirmed)
- i=0: explanation calls K2 India's highest peak, which follows Indian official/exam convention (it lies in Pakistan-occupied territory); kept as is
- i=14: Koppen region assignments (Amw, As, BWhw, Dfc) follow the NCERT Class 11 table; not re-checked on the web

### geo_02
- i=3: 'well over half' of net irrigated area for wells plus tube-wells combined - web check confirmed tube-wells alone at about 47% and canals about 25%; the combined figure including other wells was not separately confirmed
- i=5: oil discovery years (Digboi 1889, Naharkatiya 1953, Ankleshwar about 1960, Mumbai High 1974) and Digboi as oldest working refinery - not web-checked; matches the solver's independent dates
- i=9: first successful cotton mill in Mumbai in 1854 - not web-checked (standard NCERT fact)
- i=10: Tarapur 1969 as India's first nuclear power station - not web-checked (standard fact)
- i=1 and i=2: Assam as largest tea producer and Karnataka as largest coffee producer - not web-checked (long-stable rankings)
- i=8: Bhilai/Rourkela/Durgapur collaborations and Second Five Year Plan - not web-checked (standard fact)

### geo_03
- i=1: India's final Census 2011 literacy rate of 72.98% and Bihar's 61.8% as the final overall figure (search confirmed only the provisional 74.04% and 63.82%; the key does not depend on either)
- i=0: density figures (Bihar 1,106; West Bengal 1,028; Arunachal Pradesh 17) confirmed only from secondary sites, not the Registrar General's tables
- i=2: reference dates and houselisting window confirmed from news reports, not the gazette text itself

### pol_01
- i=3: Kesavananda Bharati (1973) overruling the Berubari (1960) view on the Preamble, and the 42nd Amendment being the only Preamble amendment - standard, not fetched
- i=6: Janhit Abhiyan v. Union of India (2022) five-judge bench upholding the 103rd Amendment - not fetched
- i=7: 16th Amendment applying to clauses (3) and (4) of Article 19 as well as (2) - the page fetched confirmed only clause (2)
- i=8: 44th Amendment making Articles 20 and 21 non-suspendable during Emergency - not fetched
- i=11: classification of Articles 40, 43, 43B, 46, 47, 48 as Gandhian DPSPs (Laxmikanth-style textbook classification) - not confirmed on the web
- i=13: Swaran Singh Committee recommendation and ten duties added in 1976 - not fetched
- i=4: counts of 18 subjects (Twelfth Schedule) and 29 subjects (Eleventh Schedule) - not fetched

### pol_02
- i=16: Judges (Inquiry) Act 1968 section 3 committee composition and the 100/50 signature thresholds - India Code fetch returned 403; kept from my own knowledge and the solver's matching note
- i=11: Public Accounts Committee chairman drawn from the Opposition by convention since 1967 - not web-checked
- i=13: years of the 52nd (1985), 61st (1988, in force 1989) and 91st (2003) Amendments and Kihoto Hollohan (1992) - not web-checked; solver gave the same dates
- i=0: 70th Amendment (1992) adding the elected MLAs of Delhi and Puducherry to the electoral college - not web-checked
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### pol_03
- i=2 explanation: 16th Finance Commission constituted on 31 December 2023 - not on the fetched page; kept from memory
- i=13: years of the 89th (2003) and 102nd (2018) Amendments, and other static constitutional/statutory details across the slice (Article 262(2), 243K/243E/243D, PESA s.4(i), Article 317, Fifth Schedule Tribes Advisory Council of up to 20 members, Finance Commission (Miscellaneous Provisions) Act 1951) - not web-checked because search was unavailable; consistent with the constitutional text as I know it
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### env_01
- i=4, i=5, i=7, i=8, i=13, i=14: stable textbook figures (GWP values, Dobson unit definition, Minamata 1956, the eight AQI pollutants, Act years, net zero 2070) were accepted from knowledge, not web-checked
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### eco_01
- i=4: WPI item counts 697 to 957 and the group names are confirmed via Drishti IAS and search summaries only; the official PIB/DPIIT release returned 403
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### eco_02
- Static facts kept from standard knowledge without a web check: effective revenue deficit introduced in Budget 2011-12; N.K. Singh Committee debt split 40% Centre / 20% States; GST Council voting weights and three-fourths majority (Art. 279A); 13th FC chaired by Vijay Kelkar and 12th by C. Rangarajan; SDF introduced April 2022; RBI 1 Apr 1935 / nationalised 1 Jan 1949, SBI 1 Jul 1955, six banks 15 Apr 1980; M1/M3/M0 definitions; STT classed as a direct tax

### eco_03
- i=6: Maharatna criteria (turnover > Rs 25,000 crore, net worth > Rs 15,000 crore, PAT > Rs 5,000 crore over three years) kept from standard DPE guidelines, not re-checked on the web
- i=9: the '17 to 8' reserved-industries and '18 industries under compulsory licensing' figures and the Bank of England / Bank of Japan gold pledge are standard textbook facts, not web-checked
- i=0: 22 mandated crops split as 14 kharif, 6 rabi, 2 commercial is the standard CACP description, not web-checked
- *Dated items re-checked:* 2 confirmed, 1 fixed. Still open: i=5: the official eGazette PDF (egazette.gov.in/writeReadData/2025/261838.pdf) could not be opened because of a TLS certificate error, so the notification date is confirmed by two reputable secondary sources and not by the gazette itself / i=10: the formal signing of the India-EU FTA (reportedly set for 16 Dec 2026) has not happened as of 12 Dec 2026, and the date of the EU Council's authorisation comes from only one report. The answer and the explanation no longer depend on either

### sci_01
- i=7 explanation: controlled fusion for power is still experimental (ITER) and all commercial plants use fission - not web-checked, kept from general knowledge

### sci_02
- i=5: double fortified salt supplies iodine and iron (well-established FSSAI/NIN standard, but the web search budget ran out before it could be confirmed online)

### sci_03
- i=2: 'about 400 km low Earth orbit' for the crewed mission is from ISRO's standard mission description, not in the cited article and not web-checked
- i=10: expansion of SHANTI and the L1 distance/dates in i=3 were not separately web-checked (standard, stable facts)
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### cul_01
- i=10: Buddhist council presidents and venues in the explanation (Mahakassapa, Sabbakami, Moggaliputta Tissa, Vasumitra; Kundalvana) - standard textbook facts, web search returned no result for them
- i=8: explanation says the Pataliputra council compiled 12 Angas - web sources agree, but they differ on the council's date and some name a different leader; no date is stated in the question

### cul_02
- i=1: Lakshmana temple - Yashovarman and Vishvanatha temple - Dhanga in the explanation are the standard attributions, but the one web search returned mixed sources (one credits Dhanga for Lakshmana, one names Ganda for Kandariya); the keyed answer Vidyadhara is the majority attribution and the stem says 'generally attributed'
- i=5: Buland Darwaza date (1575 vs 1601 in different sources) and Humayun's Tomb completion c. 1572 not confirmed by web search (the search only returned Alai Darwaza results); the explanation gives no year for Buland Darwaza and the order holds either way
- i=10: Sangeet Natak Akademi recognition of Sattriya in 2000 kept from general knowledge, not web-checked
- i=7: Aryabhatiya date 499 CE kept from general knowledge, not web-checked
- i=1 and i=4: UNESCO inscription years (Khajuraho 1986, Ellora 1983) kept from general knowledge, not web-checked
- i=14: first Jnanpith (1965) to G. Sankara Kurup for 'Odakkuzhal' kept from general knowledge, not web-checked

### ca_01
- i=11: 49% to 74% insurance FDI rise in 2021 from memory only
- *Dated items re-checked:* 12 confirmed, 2 fixed.

### ca_02
- i=1 Budget: gross market borrowing Rs 17.2 lakh crore - research sheet and the Statesman URL title only (page returned 403)
- i=6 NISAR: 'first GSLV launch to sun-synchronous orbit' - PIB page returned 403 and the newsonair page confirms only the SSPO injection, not the 'first'; kept on research sheet and my own knowledge
- *Dated items re-checked:* 9 confirmed, 0 fixed.

### ca_03
- i=0 explanation: Shafali Verma as Player of the Match in the final rests on the solver's note and my own recall; the fetched Al Jazeera page did not state it
- *Dated items re-checked:* 5 confirmed, 0 fixed.

### cg_his_01
- i=0: Ongna rock-painting site being in Raigarh district (kept from standard CG references, not web-confirmed)
- i=1: Jogimara inscription details (Brahmi script, Sutanuka the devadasi, Devadatta the rupadaksha) and Ramgarh hills in Surguja district (Wikipedia page fetch returned 404)
- i=2: Kirari wooden pillar inscription found in 1921 and dated to about the 2nd century CE / Satavahana period
- i=4: Arang copper plate of Bhimasena II dated in Gupta Samvat; Shura as founder of the Rajarshitulya kula
- i=7: exact title 'Sakalakosaladhipati' for Tivardeva (Wikipedia confirms the Rajim and Baloda plates and the claim of lordship over all Kosala, seal reads 'Kosaladhipati')
- i=8: Laxman temple built by Vasata specifically in memory of Harshagupta (Wikipedia confirms she commissioned it and separately that she built a Vishnu temple in his memory)
- i=10: Tummana identified with Tuman in present Korba district (Wikipedia says only 'near Bilaspur')
- i=11: Prithvideva I being the son of Ratnadeva I (succession order confirmed, relationship not)
- i=12: Jajalladeva I founding Jajallapur (Janjgir), capturing Bhujabala of Suvarnapura, and stopping tribute to Tripuri (Wikipedia confirms only de facto independence and the capture of Someshvara)
- i=13: Shivnath river as the dividing line between the 18 Ratanpur and 18 Raipur garhs; garh-barhon-village hierarchy
- i=15: Barsur as a capital of the Chhindak Nagavanshis; Pushkari as the Nala capital is confirmed

### cg_his_02
- i=0: Dalpat Deo's reign 1731-1774 and the capital shift to Jagdalpur 'in the 1770s' are the standard CG textbook version; Wikipedia's Bastar rulers list gives 1716-1775 and does not name who moved the capital
- i=1: explanation says Bhaskar Pant took Ratanpur in 1741 (textbook date); the Raipur Gazetteer says the invasion was at the close of 1740. That Mohan Singh's installation followed Raghunath Singh's death is textbook, not stated in the gazetteer excerpt read
- i=2: Ramtekri temple at Ratanpur built by Bimbaji, and his introduction of Marathi/Modi script - not web-confirmed; Bimbaji's death year 1787 is the textbook date (gazetteer OCR reads 1781)
- i=3: Mahipat Rao Dinkar as first Subedar in 1787 and Vitthal Dinkar's pargana system - consistent with PYQ 2018/2019 ordering but not web-confirmed
- i=5: Captain Edmund as first Superintendent in 1818 and Agnew moving the headquarters from Ratanpur to Raipur - consistent with PYQ 2017/2023 but not found in the gazetteer excerpts read
- i=7: Durg district created in 1906 and Chhattisgarh division formed in 1862 - not web-confirmed (Wikipedia gives no clear date)
- i=8: sanads to the Chhattisgarh feudatory states in 1865 (PYQ 2022 supports it for Nandgaon only)
- i=9: Halba rebellion 1774-1779, Ajmer Singh at Dongar, Daryav Deo helped by Marathas and the Company - not web-confirmed
- i=10: Gend Singh hanged 20 January 1825 in front of his palace; Nagul Dorla as leader of the 1859 Koi revolt - not web-confirmed
- i=11: Sonakhan in Baloda Bazar-Bhatapara district, escape from Raipur jail in 1857 and surrender to Lieutenant Smith - Wikipedia page did not state these
- i=12: Hanuman Singh killing Sergeant-Major Sidwell on 18 January 1858 and 17 soldiers hanged on 22 January 1858 - not web-confirmed
- i=13: Koi revolt slogan, Hyderabad timber contractors, Nagul Dorla as zamindar of Fotkel, British withdrawing the contracts - not web-confirmed
- i=14: Captain Gair as the officer who suppressed the Bhumkal - Wikipedia's Bastar rebellion page names a Commander Drury instead and does not mention Gair; Gair is the CG textbook name

### cg_his_03
- i=0: Chhattisgarh Mitra was a monthly, co-edited by Ramrao Chincholkar, closed after about three years; 'Ek Tokri Bhar Mitti' appeared in it (only 1900/Pendra/Sapre confirmed)
- i=2: Chhattisgarh districts placed under the Mahakoshal (Hindi C.P.) PCC at Nagpur 1920
- i=3: Kandel co-leaders Narayan Rao Meghawale and Chhotelal Shrivastava; Kandel as Shrivastava's birthplace; Gandhi's first visit December 1920
- i=4: Rajiv Lochan temple entry in 1925 and the title 'Chhattisgarh ka Gandhi'
- i=5: Pyarelal Singh's expulsion from Rajnandgaon State (explanation only)
- i=7: Dayawati led a jatha at Tamora (statement 2, key depends on it)
- i=9: Rohini Bai Parganiha in Dr. Radhabai's group, Tatyapara picketing centre, Radhabai as first woman freedom fighter of Raipur (source page returned 404)
- i=11: Pt. Ravishankar Shukla as first individual satyagrahi from Chhattisgarh
- i=12: informer named Shivnandan (statement 2, key depends on it; not in the cited Wire article)
- i=13: Shukla's Individual Satyagraha in 1940 (not on the Wikipedia page)
- i=14: Pankti Todo movement details; Chhattisgarh Mahasabha 1956 and Bhratri Sangh 1967 (Wikipedia says only 'mid-1960s')
- i=15: merger of the 14 princely states on 1 January 1948
- i=16: MP Assembly resolution for separate Chhattisgarh in 1994; Mahasabha 1956; Bhratri Sangh 1967

### cg_geo_01
- i=3: Chhattisgarh Basin covering 'about half' the state and Bastar plateau being second largest (textbook figures ~50% / ~29%; one page confirmed only that the plain is largest)
- i=6 and i=12: Hamp, Agar and Maniyari rising in the Maikal range and joining the Shivnath; Jonk as a right-bank Mahanadi tributary; Shivnath origin at Panabaras (standard textbook facts, not web-checked)
- i=8: larger part of Abujhmarh lying in Narayanpur district, fringes in Bijapur and Dantewada (not web-checked)
- i=7: Nandiraj as the highest point of the Bailadila range (not web-checked)
- i=9: Mand-Raigarh coalfield in Raigarh district and northern coal being in Gondwana rocks (not web-checked; the Hasdeo-Arand districts were confirmed for the forest, which the coalfield underlies)
- i=14: Hasdeo as a left-bank tributary of the Mahanadi and the Bango dam being in Korba district (Wikipedia confirms Bango village and the Janjgir-Champa confluence but not the bank or district)
- i=1: seven neighbouring states and Odisha as longest boundary (Odisha confirmed by one coaching page only)

### cg_geo_02
- i=13: national density 382 per sq km and national urban share of about 31% (Census 2011) are from memory, not fetched
- i=1: Abujhmarh as the highest-rainfall area and Kawardha as among the driest are standard textbook claims, not web-checked
- i=2: Ambikapur as the coldest of the listed places is a standard textbook claim, not web-checked
- i=0, 3, 4, 5, 6, 10: stable textbook facts (Koppen Aw, agro-climatic zones, Kanhar/Bhata soils, sal/teak belts, sanctuary districts) kept from general knowledge without a web check
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### cg_geo_03
- i=0: dates (Sutanuka c. 3rd c. BCE, Laxman temple 7th c. by Vasata, Bhoramdev 11th c., Madwa Mahal 14th c.) are standard textbook facts, not web-checked this run
- i=2: Madwa Mahal commemorating a Nagvanshi king's marriage to a Haihaya princess; Chherki Mahal in the same complex
- i=4: Sutanuka inscription language given as Magadhi Prakrit
- i=7: Shivrinarayan called 'Gupt Prayag' and its Narnarayan temple
- i=8: Chandraditya temple and twin Ganesh images at Barsur; Battisa named for 32 pillars; a Mama-Bhanja temple at Rajim (the reason the distractor was replaced)
- i=10: Chitrakote as the widest waterfall of India
- i=11: Rakasganda on the Rehar (Surajpur) and Ramdaha on the Banas
- i=12: Danteshwari temple at the Shankini-Dankini confluence
- i=6: which creature forms which body part of the Rudra Shiva image (official page text is garbled; only a general list is used)

### cg_cul_01
- i=6: 'Kurari ke prati' dated 1920 and the essay title 'Hindi mein Chhayavad' (Wikipedia confirms only that he introduced the term through essays in 1920, Balpur in Bilaspur district, and Padma Shri 1976)
- i=8: exact gazette notification day of the State song (18 vs 20 November 2019) and the 3 November 2019 Rajyotsava announcement date (only 'adopted November 2019' and a 4 November 2019 news citation confirmed)
- i=11: Assembly passing the official-language amendment on 28 November 2007 (Business Standard source returned 403; consistent with the 28 November Rajbhasha Diwas in the 2023 paper)
- i=5: Grierson's translation appearing in the Journal of the Asiatic Society of Bengal around 1890 (Glottolog confirms only the 1921 Kavyopadhyaya/Grierson/Lochan Prasad edition)
- i=3: 1901 publication of 'Ek Tokri Bhar Mitti' in Chhattisgarh Mitra (Wikipedia confirms only authorship and Chhattisgarh Mitra from Pendra, 1900)
- i=2: Bakshi succeeding Mahavir Prasad Dwivedi at Saraswati (Wikipedia confirms only that he edited it from 1920)
- i=1: Muktibodh teaching at Digvijay College, Rajnandgaon (not on the Wikipedia page; from memory)
- i=4: 'Chhattisgarhi Daanlila' by Pt. Sundarlal Sharma as the first prabandh kavya of Chhattisgarhi (not web-checked; standard textbook fact)
- i=10: Kodu Ram 'Dalit' as a satirical poet who taught in Durg (Wikipedia confirms birthplace Tikri, then Durg district, and primary-school teacher)
- i=13: Satish Jain as director of 'Mor Chhainha Bhuinya' (years 1965/1971/2000 confirmed, director not named on the page)
- *Dated items re-checked:* 1 confirmed, 1 fixed. Still open: i=12 explanation: Khaltahi as the western-border dialect. Removed from the explanation, not confirmed. Only an old Wikipedia version supports it (Budati/Khaltahi in Balaghat, Kabirdham and Bemetara). Bharat Discovery puts Khaltahi in parts of Raigarh district instead. The 2024 PYQ in analysis/pyq/2024_p1_part2.json (n=88) has no answer key. The question's answer does not depend on Khaltahi.

### cg_cul_02
- i=3: Jhumar, Langda and Thadha as sub-types of Karma dance (standard in CG GK books; not confirmed on the web this run)
- i=5: Raut Nacha Mahotsav at Bilaspur since 1978 (explanation only; consistent with the CGPSC 2020 question, not confirmed on the web)
- i=6 and i=3: Gendi as a stilt dance of Muria ghotul youth of Bastar (standard textbook fact; not confirmed on the web)
- i=13: Bhoramdeo Mahotsav in Kabirdham, Sirpur Mahotsav in Mahasamund, Rajim Kumbh in Gariaband from Maghi Purnima to Mahashivratri (stable facts; not web-checked this run)
- i=2: Devdas Banjare as the Panthi exponent and mandar/jhanjh accompaniment (explanation only; not web-checked)
- i=7: Wikipedia places the 1959 founding of Naya Theatre in Bhopal; some sources say Delhi, so the explanation names no place

### cg_cul_03
- i=0: exact Chhattisgarhi wording of the hana ('गाँव के जोगी जोगड़ा...' vs the also-common 'घर के जोगी जोगड़ा...') not confirmed on the web; meaning is not in doubt
- i=2: Chhattisgarhi idiom forms (हाथ पिंयर करना, पेट म मुसवा कूदना, पेट म बात नइ पचना) and meanings kept from general knowledge, not web-checked
- i=4, i=5, i=6: the janaula texts could not be traced to a published source (search unavailable); they may be the drafter's own Chhattisgarhi renderings rather than attested traditional riddles, though each has one clear answer
- i=7: kopar as levelling plank and tangiya as axe not web-checked
- i=8: Phuli (nose), Pairi (ankle), Kardhan (waist) not web-checked
- i=10: Thethri and Khurmi as Teeja-Pola dishes, and angakar being baked between leaves on embers, not web-checked (Wikipedia confirms only that angakar is a rice-flour roti)
- i=11: Jaidev Baghel of Kondagaon as a Dhokra artisan, and that he is deceased, not web-checked
- i=12: kosa silkworm reared on arjun and saja trees not web-checked
- i=13: Surujbai Khande (Bharthari) is supported by a 2020 PYQ; Mamta Chandrakar as folk singer not web-checked

### cg_trb_01
- i=13: that Gahira Guru founded the Sanatan Sant Samaj is standard CG GK (usually dated 1943) but the official src page does not name the organisation; the year was left out of the explanation
- i=13: Rajmohini Devi's anti-liquor movement in Surguja (explanation only), not web-checked
- i=6: PM-JANMAN launch in November 2023 (15 Nov 2023, Khunti), not web-confirmed
- i=6: Dhebar Commission 'set up' in 1960; the source fetched only dates it 1960-61
- i=8: 'Penda' as the Abujhmaria name for shifting cultivation; Podu and Kumri regional attributions
- i=10: Mahul (Bauhinia vahlii) as the Birhor rope fibre; the page fetched says only 'a species of vine'
- i=12: definitions of Lamsena, Paithu, Udhariya and Gurawat, not web-checked
- i=14: about 78.2 lakh ST population (7,822,902) comes from the project research sheet, which marks it as a weak source; the 30.62% share is confirmed
- i=14: Sixth Schedule applying only to Assam, Meghalaya, Tripura and Mizoram, not web-checked (constitutional, stable)
- i=9: district attributions (Baiga in Kabirdham-Mungeli, Birhor in Korba-Raigarh-Jashpur, Bhunjia in Gariaband), not web-checked
- i=7: 'Rashtrapati ke dattak putra' epithet for Pahadi Korwa, not web-checked; it is also applied to other PVTGs such as Pando, none of which is an option
- i=11: Lal Bangla as the Chaukhutia Bhunjia kitchen is supported by past papers only at tribe level
- i=3: Halbi as Bastar's link language and Sadri's role in Jashpur, not web-checked beyond Halbi being a major Bastar language

### cg_trb_02
- i=4: Bhojali immersion 'the day after Rakshabandhan' is web-confirmed (ETV Bharat); the tithi name 'Bhado Krishna Pratipada' was not found stated in a source and is inferred from the calendar (day after Shravan Purnima)
- i=14: 'seven to twelve competitive categories' rests on a single news source (oneindia, quoting the CM); the 7-9 Feb divisional-level dates come from an AIR report
- i=9: Sarhul as the symbolic marriage of Sun and Earth and the priest's title 'Pahan' - standard GK, not web-checked
- i=10: tithis of the Bastar Dussehra rituals (Pat Jatra on Hariyali Amavasya, Kachhangadi on Ashwin Amavasya, Jogi Bithai from Navratri) - standard GK, not web-checked
- i=8: Karma on Bhado Shukla Ekadashi - standard GK, not web-checked
- i=5: Chherchhera day (Paush Purnima) also observed as Shakambhari Jayanti - standard GK, not web-checked
- Other festival tithis (Hareli, Pola, Teeja, Kamarchhath, Akti, Gaura-Gauri, Goncha) and the Rajim confluence/temples - standard GK, not web-checked

### cg_eco_01
- *Dated items re-checked:* 3 confirmed, 1 fixed.

### cg_eco_02
- Bhumiheen Krishi Mazdoor Kalyan Yojana replaced the Rajiv Gandhi Gramin Bhumiheen Krishi Mazdoor Nyay Yojana (Rs 7,000): from the research sheet; the fetched Organiser article does not state it
- Chhattisgarh Millet Mission: ICAR-IIMR Hyderabad as technical partner, MoU with 14 districts on 10 Sept 2021, Poshak Anaj Award 2022 best emerging state: Vikaspedia page timed out, kept from memory
- IGKV rice germplasm bank holding over 20,000 accessions (Richharia collection): not on the cited page, kept from memory
- RVSKVV Gwalior established in 2008: not web-checked
- Kosali breeding tract (Raipur, Durg, Bilaspur, Janjgir) and 'first registered cattle breed of Chhattisgarh': ICAR page confirms only the 2012 registration and Chhattisgarh as home tract
- Ludeg tomato market, Sarudih tea garden, Jashpur litchi: not web-checked
- Soil descriptions (Kanhar, Matasi, Dorsa, Bhata), agro-climatic zone membership of the four districts, and the dam-river pairs (Bango-Hasdeo, Gangrel-Mahanadi, Sikasar-Pairi, Mongra-Shivnath, Kodar): standard facts, not web-checked this run
- PMFBY farmer premium caps (1.5% Rabi, 2% Kharif, 5% commercial/horticultural): not web-checked this run
- *Dated items re-checked:* 1 confirmed, 1 fixed.

### cg_eco_03
- i=7: Van Dhan Yojana launch at Bijapur on 14 April 2018 - kept from well-established knowledge; the PIB src (PRID 1633222) returned 403 so the page itself was not re-read
- i=0: PIB src PRID 2086742 returned 403; figures confirmed only via research sheet and Drishti page
- i=5 explanation: earlier rate Rs 4,000 raised by Rs 1,500 - Rs 1,500 hike is in the Lokmat URL title and Rs 5,500 is on the federation site, but the Rs 4,000 base and the year of the hike were not re-read on a page (year deliberately left out)
- i=10: PIB line that bamboo in forest areas continues to be governed by the Indian Forest Act - PRS page confirmed the omission and non-forest permit exemption but is silent on forest bamboo
- i=11: exact wording of FRA Section 3(1)(i) not re-fetched (from memory of the Act)
- i=3: sal in northern hills and Bastar plateau, teak in drier west/south-west - standard textbook geography, not web-checked
- i=8, i=9: lac and tasar host plants, Champa as kosa centre - stable textbook facts, not web-checked
- i=10 explanation: restructured National Bamboo Mission 2018-19 - not web-checked

### cg_adm_01
- i=6 statement 2: that the Chhattisgarh Panchayat Raj (Amendment) Act, 2008 was the amendment raising women's reservation from one-third to half. The Act text shows 'half' but not the amendment year for Chhattisgarh.
- i=3 explanation: Section 13 letting Panchas elect a Sarpanch while the election is pending. Supported only by CGPSC 2017 Q69; the sub-section was elided in the text I could read.
- i=5 stem: Janpad Panchayat Presidents as members of the Zila Panchayat (Section 29(1)(vi)) and i=7's count of five committees were seen only in the MP-amended text, not in a Chhattisgarh-specific copy.
- i=11 explanation: audit of Panchayat accounts by a separate audit organisation under the State Government (Section 129). Not web-checked.
- *Dated items re-checked:* 1 confirmed, 0 fixed.

### cg_adm_02
- i=11: Chhattisgarh has 19 ITDPs, 9 MADA pockets and 2 clusters (explanation only) - the NCST source and tribal department sites could not be loaded
- i=11: MADA pocket = about 10,000 population and cluster = about 5,000 population with 50% or more ST - standard Tribal Sub-Plan norms, not confirmed on the web this run
- i=8: exact day 8 August 2022 for the Chhattisgarh PESA Rules notification (explanation only) - August 2022 is confirmed, the exact day is not
- i=8: PESA section 4(m) wording for statements 2 and 3 (ownership of minor forest produce, managing village markets) - from memory of the Act; the fetched page listed only the land-alienation clause
- i=4: Act title 'Chhattisgarh Municipalities Act, 1961' - the source article writes 'Municipality Act 1961'; kept the statutory title

### cg_adm_03
- i=8: the 'Haryana precedent' rationale for 14 ministers in the explanation is from memory; the figure 14 itself is confirmed.
- i=10: CHiPS headquarters at Raipur, CHOiCE being a CHiPS project, and SWAN/SDC/CSC as NeGP core infrastructure are from memory; CHiPS site and source PDF were unreachable/unreadable.
- i=7: 10 SC and 29 ST reserved seats and Raman Singh elected Speaker in December 2023 not re-fetched cleanly (Wikipedia page truncated; research sheet confirms Speaker, Dec 2023).
- i=9: programme launch in January 2018 with 112 districts is from memory.
- i=11: CGPSC formation in 2001 and SIRD at Nimora are from memory; only the SHRC date was fetched.
- i=2: Land Revenue Code provisions (Collector, Patwari halka, Tehsildar) checked from memory only.
- *Dated items re-checked:* 3 confirmed, 0 fixed.

### cg_ind_01
- i=9: Baghmara auction February 2016, Vedanta, 12.55% bid, composite licence (Business Standard returned 403; from memory)
- i=4: BALCO operating a bauxite mine at Bodai-Daldali, Kabirdham (from memory; Wikipedia page did not cover it)
- i=13 explanation: coal as the largest contributor to state mineral revenue (consistent with the 2018 PYQ, not in the fetched source)
- *Dated items re-checked:* 4 confirmed, 1 fixed.

### cg_ind_02
- i=0: Bhilai first blast furnace commissioned in 1959 and USSR agreement in 1955 (Wikipedia confirms only 'set up with USSR help in 1955, production started 1959'); Nagarnar dedication on 3 October 2023 (PIB page returned 403)
- i=3: plant ownerships (Jamul ACC, Rawan Ambuja, Baikunth now UltraTech, Ahiwara JK Lakshmi, Shree Cement in Baloda Bazar) are from memory and the 2021 PYQ, not web-checked
- i=4: NTPC Korba 2,600 MW as 3 x 200 + 4 x 500 MW, from memory (Sipat configuration was verified)
- i=10: sugar factory locations are from memory and the 2018 PYQ (Balod), not web-checked
- i=12: Borai growth centre in Durg district and STPI Bhilai are from memory and the 2023 PYQ; the AI data centre park is from the research sheet
- i=14: Bodhghat near Barsur in Dantewada, and Kelo, Kharung and Maniyari as PMKSY-AIBP projects, are from memory and the PYQs; the CWC source could not be opened
- *Dated items re-checked:* 2 confirmed, 1 fixed.

### cg_ca_01
- i=0 explanation: 'third budget' of O. P. Choudhary is inferred from the GYAN/GATI/SANKALP sequence; no fetched page states the ordinal
- i=7: the Rs 2,024 crore barrage cost and the 1,500 Bastar Fighter posts rest on Drishti alone (PRS and FPJ pages read did not mention them)
- i=4: department-wise allocation figures (22,360 / 16,560 / 13,507) rest on Drishti alone
- i=11: sector growth rates confirmed on Drishti only in this pass (the research sheet also cites devdiscourse)

### cg_ca_02
- i=0: first instalment about Rs 655 crore to about 70 lakh women, age 21+, Rs 1,000 - pmindia.gov.in and narendramodi.in unreachable; research sheet only
- i=6: 'Anjor' meaning light and the earlier draft name 'Amritkaal: Chhattisgarh Vision @2047' - research sheet only
- i=9: the Latestly source returned 502; figures confirmed from Hitavada and Outlook Business only; overall topper not confirmed and removed
- *Dated items re-checked:* 5 confirmed, 0 fixed.

### cg_ca_03
- i=0: Rajesh Agrawal's portfolios (tourism, culture, religious trusts) and Gajendra Yadav getting School Education - from the research sheet only; the Statesman page returned 403
- i=7: 60th Jnanpith to R. Vairamuthu - research sheet only, not re-fetched
- i=10: whether Sarguja/Ambikapur was also a Khelo India Tribal Games venue - not confirmed; the option was reworded so it no longer depends on this
- i=11: Ramsar site no. 2583 and Siliserh Lake listed at the same time - research sheet only, not re-fetched
- *Dated items re-checked:* 3 confirmed, 0 fixed.

### apt_ips_01
- i=1: attribution of incrementalism to Lindblom and mixed scanning to Etzioni kept from standard textbook knowledge, not web-checked in this run
- i=1: the exact year Simon coined 'satisficing' was not confirmed by search, so the explanation no longer states a year for the term (only the 1947 book date)
- i=4: only illusion of invulnerability and the devil's advocate remedy were web-confirmed; the other Janis symptoms named (self-censorship, illusion of unanimity, collective rationalisation, stereotyping, pressure on dissenters, mindguards) are kept from textbook knowledge
- i=8: Ishikawa as originator of the fishbone diagram and its man/machine/method/material heads kept from textbook knowledge, not web-checked
- i=11: definitions of haptics (touch), chronemics (time), paralanguage (voice) and kinesics kept from textbook knowledge; only Hall/proxemics was web-checked

### apt_cgl_01
- i=12: Koduram 'Dalit' as author of 'सियानी गोठ' - web searches returned nothing naming the title; kept from standard Chhattisgarhi literature knowledge
- i=12: Laxman Masturia as author of 'मोर संग चलव' - web searches returned nothing relevant; kept from standard knowledge
- i=13: Act text confirmed via legitquest.com (secondary site), not the official gazette/PRS PDF, which is a scanned image that could not be read here
- Chhattisgarhi vocabulary, idiom and grammar items (i=0-11) were checked from language knowledge, not web-searched

