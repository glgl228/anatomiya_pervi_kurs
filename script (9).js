const QUESTIONS = [{"id":"q1","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чего не имеют позвонки","options":["Caput","Arcus","Processus","Corpus"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q2","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Шейные позвонки отличаются от других позвонков наличием","options":["Foramina processus transversalia","Foveae costales","Processus accessorius","Promontorium"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q3","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Грудные позвонки отличаются от других позвонков наличием","options":["Foveae costales","Foramina processus transversalia","Processus accessorius","Promontorium"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q4","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Поясничные позвонки отличаются от других позвонков наличием","options":["Proccessus accessorius, proccessus mamillaris","Tuberculum anterior et posterior","Foveae costales","Foramina processus transversalia"],"correctIndex":0,"difficulty":2,"system":"axial"},{"id":"q5","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Tuberculum caroticum имеется","options":["На VI шейном позвонке","На I грудном позвонке","На II грудном позвонке","На I шейном позвонке"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q6","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какой шейный позвонок имеет самый длинный остистый отросток","options":["VII","VI","IV","II"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q7","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какой позвонок именуется \"vertebra prominens\"","options":["VII шейный","V поясничный","VI шейный","II шейный"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q8","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Укажите части, принадлежащие первому шейному позвонку","options":["Arcus anterior","Fovea costalis","Processus spinosus","Dens"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q9","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Укажите части, принадлежащие грудному позвонку","options":["Foveae costales","Processus accesorius","Fovea articularis superior","Dens"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q10","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Укажите части, принадлежащие II шейному позвонку","options":["Dens","Fovea costales","Arcus anterior","Processus accesorius"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q11","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Укажите части, принадлежащие поясничному позвонку","options":["Processus accesorius, proccesus mamillaris","Dens","Fovea articukaris superior","Fovea costales"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q12","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что отсутствует в крестцовой кости","options":["Fovea","Apex","Cristae","Basis"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q13","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что отсутствует в грудине","options":["Incisurae articulares","Incisurae costales","Incisura clavicularis","Processus xiphoidens"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q14","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что отсутствует в грудине","options":["Foramen","Corpus","Manubrium","Incisura"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q15","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что отсутствует в ребре","options":["Processus","Corpus","Caput","Collum"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q16","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Где находится tuberculum m. scaleni anterioris","options":["На верхней поверхности I ребра","На нижней поверхности I ребра","На внутренней поверхности I и II ребер","На наружной поверхности II и III ребер"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q17","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Где проходит sulcus a. subclaviae","options":["На I ребре позади бугорка лестничной мышцы","На внутренней поверхности всех ребер","На I ребре впереди бугорка лестничной мышцы","На II ребре впереди бугорка лестничной мышцы"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q18","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие грудные позвонки имеют на теле полные реберные ямки","options":["I, XI, XII","II, VI, XI","II, X, XII","I, VIII, X"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q19","topicId":2,"srcTopic":"Верхняя конечность","text":"Какова основная функция ключицы","options":["Составляет основу для верхней конечности","Удерживает плечевой сустав на расстоянии от грудной клетки","Составляет основу грудной клетки","Сближает плечевой сустав к грудной клетке"],"correctIndex":1,"difficulty":1,"system":"upper_limb"},{"id":"q20","topicId":2,"srcTopic":"Верхняя конечность","text":"Что отсутствует в ключице","options":["Processus carocoideus","Tuberculum conoideum","Extremitas acrimialis","Extermitas sternalis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q21","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"На уровне каких ребер располагается лопатка","options":["II-VII","I-V","II-IX","III-X"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q22","topicId":2,"srcTopic":"Верхняя конечность","text":"Где располагается на лопатке cavitas glenoidalis","options":["Angulus lateralis","Angulus inferior","Angulus superior","Angulus medialis"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q23","topicId":2,"srcTopic":"Верхняя конечность","text":"На angulus lateralis лопатки отсутствует","options":["Spina scapulae","Tuberculum infraglenoidale","Cavitas glenoidalis","Collum scapulae"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q24","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости отсуствует","options":["Fossa coronoidea","Sulcus intertubercularis","Crista tuberculi minoris","Collum chirurgicum"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q25","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости отсутствует","options":["Fossa olecrani","Sulcus intertubercularis","Crista tuberculi majoris","Tuberculum minus"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q26","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости отсутствует","options":["Capitulum humeri","Collum anatomicum","Colum chirurgicum","Sulcus intertubercularis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q27","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости отсутсвует","options":["Fossa radialis","Crista tuberculi majoris","Crista tuberculi minoris","Subrus intertubercularis"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q28","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости отсутствует","options":["Sulcus intertubercularis","Epicondylus medialis","Fossa olecrani","Fossa radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q29","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости отсутствует","options":["Caput humeri","Epicondilus lateralis","Capitulum humeri","Trochlea humeri"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q30","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости отсутствует","options":["Collum chirurgicum","Fossa coronoidea","Trochlea humeri","Fossa radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q31","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости расположены","options":["Caput humeri, tuberculum majus, crista tuberculi minores","Epicondylus lateralis, fossa radialis trochlea","Capitulum humeri, trochlea, crista tuberculi majores","Fossa olecrani, fossa radialis, fossa coronoidea"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q32","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости расположены","options":["Collum anatomicum, collum chirurgicum","Fossa olecrani, collum anatomicum","Capitulum humeri, crista tuberculum minoris","Fossa radialis, sulcus intertubercularis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q33","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце плечевой кости расположены","options":["Tuberculum minus, crista tuberculi majoris","Capitulum humeri, crista tuberculi minoris","Trochlea, collum chirurgicum","Fossa coronoidea, sulcus intertubercularis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q34","topicId":2,"srcTopic":"Верхняя конечность","text":"Tuberisitas deltodea располагается","options":["На латеральной поверхноссти плечевой кости","На передней поверхности плечевой кости","На медиальной поверхности плечевой кости","Правильного ответа нет"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q35","topicId":2,"srcTopic":"Верхняя конечность","text":"Sulcus nervi radialis располагается","options":["На задней поверхности плечевой кости","На передней поверхности плечевой кости","На медиальной поверхности плечевой кости","Правильного ответа нет"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q36","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости располагается","options":["Trochlea, capitulum humeri","Tuberculum minus, capitulum humeri","Fossa olecrani, crista tuberculi minoris","Fossa radialis, crista tuberculi minoris"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q37","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости располагаются","options":["Fossa coronoidea, fossa olecrani","Sulcus intertubercularis, fossa radialis","Collum chirurgicum, capitulum humeri","Tuberositas deltoidea, sulcus spiralis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q38","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости располагаются","options":["Fossa radialis, trochlea humeri","Caput humeri, trochlea humeri","Collum anatomicum, capitulum, humeri","Incisura trochleoris, sulcus nervi radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q39","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце плечевой кости расположены","options":["Sulcus n.ulnaris","Fossa olecranii","Sulcus n.radialis","Tuberositas deltoidia"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q40","topicId":2,"srcTopic":"Верхняя конечность","text":"На локтевой кости отсутсвует","options":["Incisura ulnaris","Processus styloidens","Incisura trochlearis","Circumferentia articularis"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q41","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце локтевой кости располагаются","options":["Olecranon, processus coronoideus","Incisura ulnaris, circumferentia articularis","Incisura trochlearis, incisura ulnaris","Processus coronoideus, processus styloidens"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q42","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце локтевой кости располагаются","options":["Incisura trochlearis, incisura radialis","Incisura radialis, incisura ulnaris","Processus styloidens, incisura trochlearis","Circumferentia articularis, incisura ulnaris"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q43","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце локтевой кости располагаются","options":["Processus styloidens, circumferentia articularis","Processus coronoideus, olecranon","Incisura trochlearis, incisura radialis","Circumferentia articularis, incissura radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q44","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце локтевой кости располагаются","options":["Caput, processus styloideus","Processus styloidens, processus coronoideus","Incisura radialis, incisura ulnaris","Circumferentia articularis, incisura ulnaris"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q45","topicId":2,"srcTopic":"Верхняя конечность","text":"На лучевой кости отсутсвует","options":["Incisura radialis","Circumferentia articularis","Incisura ulnaris","Processus styloideus"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q46","topicId":2,"srcTopic":"Верхняя конечность","text":"На лучевой кости отсутсвует","options":["Collum, tuberositas","Incisura trichlearis","Incisura ulnaris","Circumferentia articularis"],"correctIndex":1,"difficulty":0,"system":"upper_limb"},{"id":"q47","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце лучевой кости располагаются","options":["Caput, collum","Circumferentia articularis, olecranon","Incisura trochlearis, processus coronoideus","Incisura radialis, tuberositas radii"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q48","topicId":2,"srcTopic":"Верхняя конечность","text":"На проксимальном конце лучевой кости располагается","options":["Circumferentia articularis, caput","Collum, processus styloideus","Caput, processus coronoideus","Incisura ulnaris, processus styloideus"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q49","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце лучевой кости располагается","options":["Processus styloideus, incisura ulnaris","Incisura ulnaris, caput","Incisura radialis, processus styloideus","Facies articularis carpea, collum"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q50","topicId":2,"srcTopic":"Верхняя конечность","text":"На дистальном конце лучевой кости располагаются","options":["Facies articularis carpea, incisura ulnaris","Incisura radialis, facies articularis carpea","Caput radii, collum radii","Processus styloideus, incisura radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q51","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости запястья находятся в его проксимальном ряду","options":["Os scaphoideum, os lunatum","os capitatum, os hamatum","Os triquetrum, os trapezium","Os pisiforme, os capitatum"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q52","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости запястья находятся в его проксимальном ряду","options":["Os trapezoideum, os capitatum","Os scaphoideum, os trapezoideum","Os lunatum, os capitatum","Os rtiquetrum, os pisiforme"],"correctIndex":3,"difficulty":1,"system":"upper_limb"},{"id":"q53","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости запястья в его дистальном ряду","options":["Os trapezium, os hamatum","Os lunatum, os pisiforme","Os capitatum, os traquetrum","Os scaphoideum, os hamatum"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q54","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости запястья находятся в его дистальном ряду","options":["Os trapezoideum, os capitatum","Os scaphoideum, os triquetrum","Os hamatum, os lunatum","Os lunatum, os trapezium"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q55","topicId":2,"srcTopic":"Верхняя конечность","text":"В проксимальном ряду запястья не располагается","options":["Os capitatum","Os lunatum","Os triquetrum","Os pisiforme"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q56","topicId":2,"srcTopic":"Верхняя конечность","text":"В дистальном ряду запястья не располагается","options":["Os triquetrum","Os hamatum","Os trapezium","Os capitatum"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q57","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Гребень подвздошной кости спереди заканчивается","options":["Spina iliaca anterior superior","Spina iliaca posterior inferior","Spina iliaca posterior superior","Spina ischiadica"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q58","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Гребень подвздошной кости сзади заканчивается:","options":["Spina iliaca posterior superior","Spina iliaca anterior superior","Spina ischiadica","Tuberositas iliasa"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q59","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Большую и малую седалищные вырезки отделяют друг от друга","options":["Spina ischiadica","Spina iliaca anterior superior","Spina iliaca posterior superior","Spina iliaca posterior inferior"],"correctIndex":0,"difficulty":2,"system":"lower_limb"},{"id":"q60","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На седалищной кости отсутствует","options":["Facies symphysialis","Spina","Ramus","Tuber"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q61","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальном конце бедренной кости отсутствует","options":["Condylus","Caput","Collum","Fovea capitis"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q62","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальном конце бедренной кости располагается","options":["Fossa trochanterica","Facies poplitea","Linea aspera","Fossa intercondylaris"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q63","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальном конце бедренной кости распологается","options":["Crista intertrochanterica","Epicondylus lateralis","Crista iliaca","Linea aspera"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q64","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На дистальном конце бедренной кости отсутствует","options":["Crista intertrochanterica","Condylus lateralis","Epicondylus medialis","Fossa intercondylaris"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q65","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На дистальном конце бедренной кости имеется","options":["Epicondylus lateralis","Linea intertrochanterica","Capyt femoris","Collum femoris"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q66","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На дистальном конце бедренной кости имеется","options":["Facies patellaris","Trochanter major","Linea aspera","Facies auricularis"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q67","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальной части большеберцовой кости располагается","options":["Eminentia intercondylaris","Genu valgum","Linea aspera","Malleolus mediallis"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q68","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"В проксимальной части большеберцовой кости располагается","options":["Tuberculum intercondylare","Incisura fibularis","Malleolus lateralis","Margo interossea"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q69","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальном конце большеберцовой кости отсутствует","options":["Malleolus medialis","Condylus lateralis","Area intercondylaris","Tuberculum intercondylare"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q70","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На проксимальном конце большеберцовой кости отсутствует","options":["Incisura fibularis","Condylus medialis","Facies articularis superior","Area intercondylaris"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q71","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На дистальном конце большеберцовой кости располагается","options":["Incisura fubularis","Facies articularis fubularis","Condylus lateralis","Area intercondylaris"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q72","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На дистальном конце большеберцовой кости располагается","options":["Malleolus medialis","Condylus medialis","Tuberositas tibiale","Tuberculum intercondylare"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q73","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На малоберцовой кости отсутствует","options":["Incisura fibularis","Apex capitis fibulac","Malleolus lateralis","Margo interossea"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q74","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"На малоберцовой кости располагается","options":["Malleolus lateralis","Malleolus medialis","Condylus lateralis","Incisura fibularis"],"correctIndex":0,"difficulty":0,"system":"lower_limb"},{"id":"q75","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Какие кости располагаются в проксимальном ряду предплюсны","options":["Talus, calcaneus","Talus, ossa cuneiformia","Os naviculare, os cuboideum","Calcaneus, os naviculare"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q76","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Какие кости располагаются в дистальном ряду предплюсны","options":["Os naviculare, ossa cuneiformia","Os calcaneus, os talus","Os capitatum, os hamatum","Os cuneiformia, os talus"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q77","topicId":3,"srcTopic":"Нижняя конечность и таз","text":"Укажите зародышевые листки","options":["Эктодерма, мезодерма, энтодерма","Эндодерма, мезенхима","Мезодерма, мезенхима","Эктодерма, мезенхима"],"correctIndex":0,"difficulty":1,"system":"lower_limb"},{"id":"q78","topicId":4,"srcTopic":"Общая остеология","text":"Каково значение скелета","options":["Опора, защита, движение, участие в минеральном обмене","Образование полостей тела","Движение при помощи костных рычагов","Опора для мягких тканей"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q79","topicId":4,"srcTopic":"Общая остеология","text":"Укажите слои надкостницы","options":["Наружный фиброзный, внутренний камбиальный","Наружный, средний, внутренний","Сосудистый и богатый нервами","Мышечный и соединительнотканный"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q80","topicId":4,"srcTopic":"Общая остеология","text":"От чего зависит твердость кости","options":["От возроста человека","От органических веществ","От структуры кости","От минеральных солей"],"correctIndex":3,"difficulty":0,"system":"osteology"},{"id":"q81","topicId":4,"srcTopic":"Общая остеология","text":"За счет чего происходит рост кости в ширину","options":["Внутреннего, остеогенного слоя надкостницы","Метаэпифизарного хряща","Эпифизов","Фиброзного слоя надкостницы"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q82","topicId":4,"srcTopic":"Общая остеология","text":"Какие изгибы различают в позвоночнике в норме","options":["2 лордоза и 2 кифоза","Кифоз влево","Кифоз вправо","Сколиозы"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q83","topicId":4,"srcTopic":"Общая остеология","text":"От чего зависит эластичность кости","options":["От органического вещества оссеина","От неорганических веществ","От внешних условий","От строения кости"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q84","topicId":4,"srcTopic":"Общая остеология","text":"За счет чего происходит рост кости в длину","options":["За счет метаэпифизарного хряща","За счет эпифизов","За счет диафиза","За счет надкостницы"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q85","topicId":4,"srcTopic":"Общая остеология","text":"Какие ребра называются истинными","options":["7 верхних, соединяющихся с хрящами","7 верхних, прикрепляющиеся к телу грудины","6 верхних, приклепляющихся хрящами к грудине","7 верхних, непосредственно прикрепляющихся к грудине"],"correctIndex":3,"difficulty":1,"system":"osteology"},{"id":"q86","topicId":4,"srcTopic":"Общая остеология","text":"Где располагается sulcus costaе","options":["На внутренней поверхности, поверхнему краю ребра","На внутренней поверхности, посередне тела","На наружной поверхности, поверхнему краю","На наружной поверхности тела, понижнему карю"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q87","topicId":4,"srcTopic":"Общая остеология","text":"Чем представлено органическое вещество кости","options":["Оссеином","Межклеточным веществом","Коллагеновыми волокнами","Остеокластами"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q88","topicId":4,"srcTopic":"Общая остеология","text":"Чем представлена костная ткань","options":["Компактным и губчатым веществом","Твердым и сетчатым веществом","Костными перекладинами","Костными клетками"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q89","topicId":4,"srcTopic":"Общая остеология","text":"Сколько позвонков составляет поясничный отдел позвоночника","options":["5","7","4","3"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q90","topicId":4,"srcTopic":"Общая остеология","text":"Из каких частей состоит скелет","options":["Черепа, скелет туловища, скелет конечностей","Длинныз и коротких костей","Длинных, коротких и смешанных костей","Из трубчатых, плоских, коротких костей"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q91","topicId":4,"srcTopic":"Общая остеология","text":"Перечислите составные части кости, как органа","options":["Костная ткань, надкостница, суставной хрящ, костный мозг, сосуды и нервы","Компактное и губчатое вещество","Остеоны и промежуточное вещество","Костная ткань, сосуды и нервы"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q92","topicId":4,"srcTopic":"Общая остеология","text":"Укажите структурную единицу костной ткани","options":["Остеон","Губчатое вещество","Комппактное вещество","Костная клетка"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q93","topicId":4,"srcTopic":"Общая остеология","text":"Укажите основные разновидности костей скелета","options":["Трубчатые, плоские, смешанные","Длинные, короткие","Цилиндрические и плоские","Блоковидные, широкие, короткие"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q94","topicId":4,"srcTopic":"Общая остеология","text":"Чем покрыта суставная поверхность кости","options":["Суставной хрящ","Соединительная ткань","Сосуды","Нервы"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q95","topicId":4,"srcTopic":"Общая остеология","text":"Какие части различают в трубчатых костях","options":["Диафиз, эпифизы, метафизы, эпофизы","Caput, corpus, эпифизы","Caput, corpus, externitas proximalis et distalis","Диафиз, эпифизы"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q96","topicId":4,"srcTopic":"Общая остеология","text":"За счет чего кость растет в длину","options":["Метаэпифизарный хрящ","Эпифизы","Диафиз","Надкостница"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q97","topicId":4,"srcTopic":"Общая остеология","text":"Какой костный мозг содержится в костях","options":["Красный и желтый","Белый и желтый","Красный и серый","Желтый и серый"],"correctIndex":0,"difficulty":0,"system":"osteology"},{"id":"q98","topicId":4,"srcTopic":"Общая остеология","text":"Какие кости относятся к костям туловища","options":["Позвонки, ребра, грудина","Позвонки, ребра, лопатки","Позвонки, грудина, ключица","Позвонки, ключица, лопатка"],"correctIndex":0,"difficulty":1,"system":"osteology"},{"id":"q99","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"На какие отделы делится позвоночный столб","options":["Шейный, грудной, поясничный, крестцовый, копчиковый","Шейный, грудной, поясничный, крестцовый","Шейный, грудной, крестцовый, копчиковый","Шейный, поясничный, крестцовый"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q100","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько позвонков составляют шейный отдел позвоночника","options":["7","8","5","6"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q101","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько позвонков составляют грудной отдел позвоночника","options":["12","8","5","10"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q102","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько позвонков составляет поясничный отдел позвоночника","options":["5","7","4","3"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q103","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько позвонков образует крестец","options":["5","4","7","12"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q104","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько позвонков образует копчик","options":["1-5","1-3","1-2","1-8"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q105","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие части имеет позвонок","options":["Corpus, arcus,7 отростков","Corpus processus transversas","Corpus foramen vertebrae","Corpus, processus spinosus"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q106","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Назовите характерный признаки шейных позвонков","options":["Foramina transversalia","Fovea costalis","Processus manillaris","Tuberculum auterius"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q107","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем характеризуются поперечные отростки шейных позвонков","options":["Foramina transversalia","Fovea cosralis transversalis","Tuberculum scaleni","Очень малая величина"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q108","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Как называется шейный позвонок","options":["Atlas","Vertebra cervicalis","Vertebra promideus","Axis"],"correctIndex":1,"difficulty":0,"system":"axial"},{"id":"q109","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Как называется второй шейный позвонок","options":["Axis","Vertebra promineus","Vertebra caroticum","Vertebra cervicalis"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q111","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Как называется седьмой шейный позвонок","options":["Vertebra promineus","Atlas","Axis","Vertebra caroticum"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q112","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что является характерным для шестого шейного позвонка","options":["Tuberculum caroticum","Tuberculum anterius","Tuberculum musculi scalemi","Tuberculum posterius"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q113","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что находится на передней дуге атланта","options":["Tuberculum anterius","Processus anterior","Sulcus atlantis","Foramen transversarium"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q114","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что имеется у атланта вместо остистого отростка","options":["Tuberculum posterius","Arcus posterior","Arcus anterior","Massae posterior"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q115","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем соединены дуги атланта","options":["Massae lateralis","Facies articularis","Tuberculum anterius","Processus articularis"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q116","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем отличается от других второй шейный позвонок","options":["Dens","Отсутствием тела","Massae lateralis","Tuberculum posterius"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q117","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем отличаются грудные позвонки от других позвонков","options":["Foveae costales","Dens","Arcus anterior","Arcus posterior"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q118","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что проходит в поперечных отверстиях шейных позвонков","options":["Arteria et vena vertebralis","Processus manillaris","Musculus vertebralis","Nervus vertebralis"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q119","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Куда направлены остистые отростки грудных позвонков","options":["Вниз","Влево","Медиально","Латерально"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q120","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Как называется верхняя часть крестца","options":["Basis","Apex","Hiatus sacralis","Facies superior"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q121","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Как называется нижняя суженная часть крестца","options":["Apex","Facies interior","Hiatus sacralis","Facies superior"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q122","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что образует передний край основания крестца с телом последнего поясничного позвонка","options":["Promontorium","Apex ossis sacri","Basis ossis sacri","Кифоз"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q123","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие образования имеются на тазовой поверхности крестца","options":["Foramina sacralia pelvine et lineae transversae","Facies auricularis","Coruna sacralia","Foramina sacraliae dorsaliae"],"correctIndex":0,"difficulty":2,"system":"axial"},{"id":"q124","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что имеется на дорсальной поверхности крестца","options":["Foramina sacralia dorsalia 5 cristae sacrales","Facies auricularis","Foramina sacralia pelvina","Foramina sacralia dorsalia"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q125","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что находится на боковых поверхностях крестца","options":["Facies auricularis, tuberositas sacralis","Crista sacralis lateralis","Crista sacralis intermedia","Crista sacralis media"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q126","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем образован crista sacralis mediana","options":["Processus spinosus","Processus transversus","Processus articulares","Tuberisitas sacralis"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q127","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем образован crista sacralis intermedia","options":["Processus articularis","Cornua sacralia","Processus transversus","Processus spinosus"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q128","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Чем образован crista sacralis lateralis","options":["Processus transversus","Processus articularis","Processus spinosus","Cornae sacralia"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q129","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие изгибы различают в позвоночнике в норме","options":["Лордозы и кифозы","Сколиозы и кифозы","Лордозы и сколиозы","Вправо и влево"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q130","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Куда напрвлены изгибы позвоночника в шейном и поясничном отделах","options":["Вперед","Анзад","Влево","Вправо"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q131","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Куда напрвлены изгибы позвоночника в грудном и крестцовом отделах","options":["Назад","Вперед","Влево","Вправо"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q132","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Из каких костей состоит скелет грудной   клетки","options":["Грудина, ребра, грудные позвонки","Ребра","Грудина, грудные позвонки","Ребра, грудные позвонки"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q133","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Из каких частей состоит грудина","options":["Manubrium, corpus processus xiphoideus","Corpus, caput, extremitas distalis","Corpus, extremitas superior et inferior","Manubrium, corpus processus"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q134","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что имеется на верхнем крае рукоятки грудины","options":["Incisura jcunlaris,2 incisura clavisuralis","Incisura jugularis e.t costalis","Angulus sterni","Linea transversa"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q135","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что обарзуется между нижним краем рукоятки грудины и верхним краем тела грудины","options":["Angulus sterni","Linea muscularis","Incisura clavicularis","Incisura jugularis"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q136","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что имеется на краях тела грудины","options":["Incisurae costales","Incisurae lateralis","Angulus sterni","Incisurae jugularis"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q137","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько пар ребер у человека","options":["12","7","10","8"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q138","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"На какие группы делятся ребра","options":["Costae, verae, spurial, fluctuantes","Costae verae, spuriae","Costae prima, sacunda, tertia","Costae spiriae, fluctuantes"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q139","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие ребра называются истинными","options":["Прикрепляющиеся непосредственно к грудине","Прикрепляющиеся к вышележащим ребрам","Прикрепляющиеся к рукоятке грудины","Прикрепляющиеся к corpus sterni"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q140","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что образуется между нижним краем рукоятки грудины и верхним краем тела грудины","options":["Angulus sterni","Linea muscularis","Incisura jugularis","Processus xiphoideus"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q141","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что имеется на краях тела грудины","options":["Incisura costales","Angulus sterni","Incisura jugularis","Incisura claviculares"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q142","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Сколько пар ребер у человека","options":["12","7","10","8"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q143","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"На какие группы делятся ребра","options":["Costal veral, spurial, fluctuantes","Costal superioris, inferiores","Costal prima, sacunda, tertia","Costal spirial, fluctuantes"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q144","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие ребра называется истинными","options":["Прикрепляющиеся непосредственно к грудине","Прикреплящиеся к вышележащим ребрам","Прикрепляющиеся к рукоятке грудны","Прикрепляющиеся к copus sterni"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q145","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие ребра называются ложными","options":["Присоединяющиеся к хрящу вышележащего ребра","Соединяющиеся с грудиной","Не соединяющиеся с позвоночником","Не имеющие хряща"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q146","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что различают на каждом ребре","options":["Caput, collum, tuberculum, angulus, corpus","Caput collum, facies articularis","Caput, corpus, cxtrenutas superior","Caput, corpus, processus anterior"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q147","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Какие поверхности различают на первом ребре","options":["Верхняя и нижняя","Передняя и задняя","Медиальная и латеральная","Внутренняя и наружная"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q148","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Где располагается бороздка ребре","options":["На внутренней поверхности по нижнему краю ребра","На внутренней поверхности по верхнему краю ребра","На наружной поверхности по нижнему краю ребра","На наружной поверхности по верхнему краю ребра"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q149","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что располагается в бороздке ребра","options":["Межреберные сосуды и нерв","Межреберные нервы","Мебреберные сосуды","Межреберные мышцы"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q150","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"Что располагается на верхнем крае шейки ребра","options":["Crista colli costal","Sulcus costal","Tuberculum costal","Facies articularis colli costal"],"correctIndex":0,"difficulty":0,"system":"axial"},{"id":"q151","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"На каких ребрах отсутствует бугорок и его суставная поверхность","options":["XI и XII","I и X","X и XI","I и XII"],"correctIndex":0,"difficulty":2,"system":"axial"},{"id":"q152","topicId":1,"srcTopic":"Позвоночник и грудная клетка","text":"У каких ребер нет на суставной поверхности головки гребешка","options":["I, XI, XII","X, XII","X, XI","I, X"],"correctIndex":0,"difficulty":1,"system":"axial"},{"id":"q153","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости входят в состав плечевого пояса","options":["Ключица, лопатка","Грудина, ключица, лопатка","I ребро, ключица, плечо","Грудина, ключица, I ребро"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q154","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости входят в состав свободной верхней конечности","options":["Плечо, предплечье, кисть","Плечо, лопатка, предплечье","Лопатка, плечо","Предплевье, кисть"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q155","topicId":2,"srcTopic":"Верхняя конечность","text":"На какие части делится ключица","options":["Corpus, exremitas sterualis, extremitas acromialis","Corpus, extremitas proximalis, extremitas sternalis","Corpus, caput, estremitas proximalis","Corpus, caput, processus acromialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q156","topicId":2,"srcTopic":"Верхняя конечность","text":"С чем сочленяется медиальный конец ключицы","options":["С грудной","С плечевой костью","С лопаткой","С acromion"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q157","topicId":2,"srcTopic":"Верхняя конечность","text":"С чем сочленяется латеральной конец ключицы","options":["С acromion","С processus coracoideus","C i ребром","C грудиной"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q158","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие поверхности имеет ключица","options":["Верхняя и нижняя","Передняя и задняя","Латеральная и медиальная","Акромиальная и груднная"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q159","topicId":2,"srcTopic":"Верхняя конечность","text":"Что имеется на нижней поверхности ключицы","options":["Tuberculum conoideum","Facies articularis","Tuberculum m.scaleni","Tuberculum interior"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q160","topicId":2,"srcTopic":"Верхняя конечность","text":"Какую форму имеет лопатка","options":["Плоская, треугольная","Длинная, плоская","Широкая, плоская","Плоская, четырехугольная"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q161","topicId":2,"srcTopic":"Верхняя конечность","text":"Какую форму имеет лопатка","options":["Плоская треугольная","Длиннаябплоская","Широкаябплоская","Плоская, четырехугольная"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q162","topicId":2,"srcTopic":"Верхняя конечность","text":"К чему прилегает лопатка","options":["К задней поверхности грудной клетки от II доVII ребра","К передней поверхности грудной клетки","К плечевой кости и передплечью","К ключице и грудине"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q163","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие поверхности имеются у лопатки","options":["Передняя и задняя","Медиальная и задняя","Передняя и латеральная","Медиальная и латеральная"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q164","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие края имеются у лопатки","options":["Margo superior, inferior, lateralis","Margo anterior, posterior, medialis","Margo lateralis, medialis, inferior","Margo superior, inferior, medialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q165","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие углы имеются у лопатки","options":["Angulus superior, inferior, lateralis","Angulus medialis, lateralis, inferior","Angulus medialis, lateralis, superior","Angulus anterior, lateralis, medialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q166","topicId":2,"srcTopic":"Верхняя конечность","text":"Что имеется на передней поверхности лопатки","options":["Fossa suscapularis","Fossa supraspinata","Fossa infraspinata","Fossa infraglenoidalis"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q167","topicId":2,"srcTopic":"Верхняя конечность","text":"Что различают на задней поверхности лопатки","options":["Fossa supraspinata, infraspinata, spina scapulae","Spina scapulae, fossa infraspinata, processus coracoideus","Fossa supraspinata, spina scapulae, incisura scapulae","Spina scapulae, cavitas glenoidalis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q168","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие отростки имеет лопатка","options":["Acromion, processus, coracoideus","Acromion et processus styloideus","Processus coronoideus et acromion","Acromion et olecranon"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q169","topicId":2,"srcTopic":"Верхняя конечность","text":"Какими костями образован проксимальный ряд костей запястья","options":["Os scaphoideum, lunatum, triguetrum, pisiforme","Os trapeziumm, os trapezoideum, capitatum, hamatum","Os scaphaideum, lunatumm, capitatumm, hamatum","Os scaphaideum, capitatum, hamatum"],"correctIndex":0,"difficulty":2,"system":"upper_limb"},{"id":"q170","topicId":2,"srcTopic":"Верхняя конечность","text":"Какими костями образован дистальный ряд костей запястья","options":["Os trapezium, trapezoideum, capitatum, hammatum","Os scaphoideum, lunatum","Os trapezium, trapezoideum, lunatum, hamatum","Os trapezium, hamatumm, pisiformme"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q171","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие кости проксимального ряда запястья непосредственно соединяются с концом лучевой кости","options":["Os scaphoideum, lunatum, triguetrum","Os scaphoideum, lunatum, capitatum","Os scaphoideum, triguetrumm, pisiformme","Os scaphoideum, lunatumm, hamatum"],"correctIndex":0,"difficulty":2,"system":"upper_limb"},{"id":"q172","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие фаланги различают","options":["Phalaux proximmalis, media, distalis","Phalaux proximalis et media","Phalaux proximmalis et distalis","Phalaux inferior et superior"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q173","topicId":2,"srcTopic":"Верхняя конечность","text":"Что имеется на верхнем конце лучевой кости","options":["Caput radii","Processus styloideus","Incisura ulnaris","Tuberisitas radii"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q174","topicId":2,"srcTopic":"Верхняя конечность","text":"Что имеется на нижнем конце лучевой кости","options":["Processus styloideus","Incisura radialis","Caput radii","Circumferentia articularis"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q175","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие отростки имеет лучевая кость","options":["Processus styloideus","Processus coronoideus","Processus olecranon","Processus corocoideus"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q176","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие вырезки имеет лучевая костьь","options":["Incisura ulnaris","Incisura trochlearis","Incisura radialis","Incisura coronoideus"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q177","topicId":2,"srcTopic":"Верхняя конечность","text":"Из каких частей состоит кисть","options":["Cаrpi, metacarpi, ossa digitorum manus","Corpus phalaux digitorumm","Corpus metacorpus","Metacorpus phalaux digitorum"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q178","topicId":2,"srcTopic":"Верхняя конечность","text":"Назовите ямки лопатки","options":["Fossa supraspinata, infraspinata, fossa subscapularis","Fossa, superior, inferior, anterior","Cavitas glenoidalis","Fossa subscapularis, fossa coronoidea"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q179","topicId":2,"srcTopic":"Верхняя конечность","text":"Что располагается на латеральном углу лопатки","options":["Cavitas glenoidalis","Incisura scapulae","Processus coracoideus","Acromion"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q180","topicId":2,"srcTopic":"Верхняя конечность","text":"Что находится над cavitas glenoidalis","options":["Tuberculum supraglenoidale","Tuberculum infraglenoidale","Processus coracoideus","Incisura scapulae"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q181","topicId":2,"srcTopic":"Верхняя конечность","text":"К каким костям принадлежит плечевая кость","options":["Длинная, трубчатая","Длинная, плоская","Смешанная","Короткая, трубчатая"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q182","topicId":2,"srcTopic":"Верхняя конечность","text":"Из каких частей состоит плечевая кость","options":["Диафиз, метафиз, эпифиз, апофизы","Диафиз, метафизы","Диафиз, эпифизы","Эпифизы, метафизы"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q183","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие шейки имеет плечевая кость","options":["Collum anatomicum et collum chirurgicum","Collum superior et inferior","Collum anterior et posterior","Collum ulnaris et radialis"],"correctIndex":0,"difficulty":1,"system":"upper_limb"},{"id":"q184","topicId":2,"srcTopic":"Верхняя конечность","text":"Какую форму имеет тело плечевой кости","options":["Цилиндрическая","Эллипсоидная","Треугольная","Шаровидная"],"correctIndex":0,"difficulty":0,"system":"upper_limb"},{"id":"q185","topicId":2,"srcTopic":"Верхняя конечность","text":"Какие поверхности различают на нижнем конце тела плечевой кости","options":["Facies medialis, lateralis, posterior","Facies medialis, lateralis, anterior","Facies anterior, posterior, lateralis","Facies anterior, posterior, medialis"],"correctIndex":0,"difficulty":2,"system":"upper_limb"},{"id":"q186","topicId":5,"srcTopic":"Кости черепа","text":"На затылочной кости отсутствует","options":["Processus pterygoideus","Linea nuchae inferior","Protuberantia externa","Sulcus sinus transversi"],"correctIndex":0,"difficulty":1,"system":"skull"},{"id":"q189","topicId":5,"srcTopic":"Кости черепа","text":"На затылочной кости имеется","options":["Eminentia cruciformis","Processus styloideus","Processus pterygoideus","Tuberculum arbiculare"],"correctIndex":0,"difficulty":0,"system":"skull"},{"id":"q190","topicId":5,"srcTopic":"Кости черепа","text":"На лобной кости имеется","options":["Foramen supraorbitale","Foramen infraorbitales","Sulcus sinus transversus","Foramen rotumdum"],"correctIndex":0,"difficulty":0,"system":"skull"},{"id":"q191","topicId":5,"srcTopic":"Кости черепа","text":"На клиновидной кости отсутствует","options":["Foramen jugulare","Sulcus chiosmatis","Canalis opticus","Foramen rotundum"],"correctIndex":0,"difficulty":1,"system":"skull"},{"id":"q192","topicId":5,"srcTopic":"Кости черепа","text":"Какие отверстия имеются на больших крыльях клиновидной кости","options":["Foramen rotundum, ovale, stylomastoideum","Foramen rotundum, ovale, spinosum","Foramen ovale, spinosum, stylomastoideum","Foramen rotundum, spinosum, mastoideum"],"correctIndex":1,"difficulty":2,"system":"skull"},{"id":"q193","topicId":5,"srcTopic":"Кости черепа","text":"Части височной кости","options":["Pars squamosa, pars tympanica, pars petrosa","Pars petrosa, pars tympanica","Pars squamosa, pars basillaris","Pars squamosa, pars lateralis et medialis"],"correctIndex":0,"difficulty":1,"system":"skull"},{"id":"q194","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Место прикрепления m.pectoralis major?","options":["crista tuberculi majoris os humeri","tuberositas deltoidea ossis humeri","margo medialis scapulae","processus coracoideus scapulae"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q195","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы груди?","options":["m.pectoralis minor","m.temporalis","m.pterygoideus lateralis","m.sternothyroideus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q196","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы груди?","options":["m.serratus anterior","m.levator scapulae","m.rhomboideus major","m.temporalis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q197","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Что образуется в сухожильном центре диафрагмы?","options":["foramen venae cavae","trigonum lumbocostale","trigonum sternocostale","hiatus esophageus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q198","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Что проходит через hiatus aorticus?","options":["Aorta, ductus thoracicus","Esophageus","Vena cava","Aorta, vena cava"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q199","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Где образуется trigonum lumbocostale?","options":["pars  costalis, pars lumbalis","foramen venae cavae","pars sternalis, pars costalis","hiatus esophageus"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q200","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Где образуется trigonum sternocostale?","options":["pars sternalis, pars costalis","pars  costalis, pars lumbalis","foramen venae cavae","hiatus esophageus"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q201","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Что проходит через hiatus esophageus?","options":["Esophagus, n.vagus","N.vagus","Esophagus, ductus limphaticus","Vena cava inferior"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q202","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Поверхностные мышцы груди?","options":["m.serratus anterior","m.subscapularis","m.pterygoideus lateralis","m.sternothyroideus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q203","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Глубокие мышцы груди?","options":["m.transversus thoracis","m.subscapularis","m.pterygoideus lateralis","m.sternothyroideus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q204","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы брюшной стенки?","options":["m.rectus abdominus, m.pyramidalis","m.teres major","m.levator scapulae","m.temporalis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q205","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы брюшной стенки?","options":["m.obliquus externus abdominus","m.teres major","m.levator velli palatini","m.levator scapulae"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q206","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Что проходит через паховый канал у мужчин?","options":["funiculus spermaticus","lig. teres uteri","v.spermaticus","a.abdominis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q207","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Что проходит через паховый канал у женщин?","options":["lig. teres uteri","funiculus spermaticus","v.spermaticus","a.abdominis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q208","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Переднюю стенку пахового канала образует?","options":["aponeurosis m.obliqui externi abdominis","mm.obliqus internus abdominis et transversus abdominis","fascia transversalis","mm.obliquus externus abdominis"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q209","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышца задней стенки живота?","options":["m.quadratus lumborum","m.rectus abdominus","m.pyramidalis","m.teres major"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q210","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"В состав m.erector spinae входит?","options":["m. iliocostalis, m. spinalis, m. longissimus","m.iliocostalis,m.rectus capitis posterior major","m.spinalis,m.obliquus capitis inferior","m.transversospinalis,m.rotatores"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q211","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"В состав m.transversus spinae входит?","options":["m.semispinalis, mm.rotatores, mm.muitifidi","mm.multifidi,m.iliocostalis","m.rectus capitis posterior major, m.spinalis  m.longissimus","m.iliocostalis,mm.rotatores"],"correctIndex":0,"difficulty":1,"system":"trunk_muscles"},{"id":"q212","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы спины?","options":["m. trapezius","m.pyramidalis","m.pectoralis minor","m.gemelli superior"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q213","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы спины?","options":["m.latissimus dorsi","m.pectoralis minor","m.gemelli superior","m.facialis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q214","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Мышцы спины?","options":["m.romboideus minor","m.pterygoideus lateralis","m.sternothyroideus","m.pterygoideus lateralis"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q215","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Место прикрепления m. levator scapulae?","options":["margo superior scapulae","margo medialis scapulae","crista tuberculi minoris humeri","spina scapulae"],"correctIndex":1,"difficulty":1,"system":"trunk_muscles"},{"id":"q216","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Поверхностные мышцы спины?","options":["m. trapezius","m. splenius cervicis et capitis","m. erector spinae","m. longissimus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q217","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Поверхностные мышцы спины?","options":["m. latissimus dorsi","m. splenius cervicis et capitis","m. erector spinae","m. longissimus"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q218","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Глубокие мышцы спины?","options":["M. splenius cervicis et capitis","M. trapezius","M. latissimus dorsi","M. levator scapulae"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q219","topicId":6,"srcTopic":"Мышцы туловища и диафрагма","text":"Глубокие мышцы спины?","options":["M. erector spinae","M. trapezius","M. latissimus dorsi","M. levator scapulae"],"correctIndex":0,"difficulty":0,"system":"trunk_muscles"},{"id":"q220","topicId":7,"srcTopic":"Мышцы конечностей","text":"m.biceps brachii начинается?","options":["tuberculum supraglenoidale, processus carocoideus","tuberositas humeri","processus coranoideus","tuberositas infraglenoidalis"],"correctIndex":0,"difficulty":1,"system":"limb_muscles"},{"id":"q221","topicId":7,"srcTopic":"Мышцы конечностей","text":"Мышцы плечевого пояса?","options":["m.teres major","m.biceps brachi","m.temporalis","membrana interossea"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q222","topicId":7,"srcTopic":"Мышцы конечностей","text":"Мышцы плечевого пояса?","options":["m.subscapularis","m.biceps brachi","m.temporalis","tuberositas ulnae"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q223","topicId":7,"srcTopic":"Мышцы конечностей","text":"Мышцы плеча?","options":["m.biceps brachii","m.teres minor","m.infraspinatus","m.omochyoideus"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q224","topicId":7,"srcTopic":"Мышцы конечностей","text":"Мышцы предплечья?","options":["m.pronater teres","m.brachialis","m.omochyoideus","m.flexor pollicis brevis"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q225","topicId":7,"srcTopic":"Мышцы конечностей","text":"Мышцы предплечья?","options":["m.palmaris longus","m.sartorius","m.brachialis","m.omochyoideus"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q226","topicId":7,"srcTopic":"Мышцы конечностей","text":"Передняя группа мыщц плеча?","options":["m.biceps bracii","m.deltoideus","m. infraspinatus","m.triceps brachii"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q227","topicId":7,"srcTopic":"Мышцы конечностей","text":"Передняя группа мыщц плеча?","options":["m.brachialis","m.anconeus","m.pronator teres","m. palmaris longus"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q228","topicId":7,"srcTopic":"Мышцы конечностей","text":"Задняя группа мыщц плеча?","options":["m.triceps bracii","m.biceps bracii","m.deltoideus","m.teres minor"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q229","topicId":7,"srcTopic":"Мышцы конечностей","text":"Передняя глубокая группа мышц предплечья?","options":["M.flexor policis longus","M.pronator teres","M.flexor carpi radialis","M.flexor carpi ulnaris"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q230","topicId":7,"srcTopic":"Мышцы конечностей","text":"Внутренняя группа мышц таза?","options":["M.psoas major","M. gluteus maximus","M.gluteus minimus","M.gluteus medius"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q231","topicId":7,"srcTopic":"Мышцы конечностей","text":"Наружная группа мышц таза?","options":["M. gluteus maximus","M.psoas major","M.iliopsoas","M.psoas minor"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q232","topicId":7,"srcTopic":"Мышцы конечностей","text":"Наружная группа мышц таза?","options":["m. gluteus medius","m.psoas major","m.iliopsoas","m.psoas minor"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q233","topicId":7,"srcTopic":"Мышцы конечностей","text":"Медиальная группа мышц бедра?","options":["M.adductor longus","M.semitendineus","M.semimembranosus","M.vastus lateralis"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q234","topicId":7,"srcTopic":"Мышцы конечностей","text":"Задняя группа мышц бедра?","options":["M.semitendineus","M.pectineus","M.adductor longus","M.adductor brevis"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q235","topicId":7,"srcTopic":"Мышцы конечностей","text":"К передней группе мышц голени относится?","options":["m.tibialis anterior","m. tibialis posterior","m. flexor hallucis longus","m. piriformis"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q236","topicId":7,"srcTopic":"Мышцы конечностей","text":"К передней группе мышц голени относится?","options":["m. extensor digitorum longus","m. flexor digitorum longus","m. flexor hallucis longus","m. tibialis posterior"],"correctIndex":0,"difficulty":1,"system":"limb_muscles"},{"id":"q237","topicId":7,"srcTopic":"Мышцы конечностей","text":"К задней группе мышц голени относится?","options":["m. soleus","m. extensor digitorum longus","m. tibialis anterior","m. extensor hallucis longus"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q238","topicId":7,"srcTopic":"Мышцы конечностей","text":"К боковой группе мышц голени относится?","options":["m. peroneus longus","m. gastrocnemius","m. tibialis anterior","m. peroneus bravis"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q239","topicId":7,"srcTopic":"Мышцы конечностей","text":"К боковой группе мышц голени относится?","options":["m. peroneus bravis","m. peroneus longus","m. gastrocnemius","m. tibialis anterior"],"correctIndex":0,"difficulty":0,"system":"limb_muscles"},{"id":"q240","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К жевательном мышцам относится?","options":["m. masseterica","m. orbicularis oculi","m. buccalis","m. zygomaticus"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q241","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К жевательном мышцам относится?","options":["m. temporalis","m. orbicularis oculi","m. buccalis","m. zygomaticus"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q242","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К жевательном мышцам относится?","options":["m. pterygoideus lateralis","m. orbicularis oris","m. buccalis","m. levator labiales superior"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q243","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К мимическим мышцам относится?","options":["m. Corrugator supercilli","m. pterygoidea laterale","m. pterygoidea mediale","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q244","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К мимическим мышцам относится?","options":["m. orbicularis oris","m. pterygoidea laterale","m. pterygoidea mediale","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q245","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К мимическим мышцам относится?","options":["m. orbicularis oculi","m. pterygoidea laterale","m. pterygoidea mediale","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q246","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К мимическим мышцам относится?","options":["m. zygomaticus major","m. pterygoidea laterale","m. pterygoidea mediale","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q247","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К поверхностной группе мышц шеи относится?","options":["m. plathysma","m. longus capiti","m. longus colli","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q248","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К поверхностной группе мышц шеи относится?","options":["m. sternoclaidomastoideus","m. scalene posterior","m. scalene anterior","m. masseterica"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q249","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К средней группе мышц шеи относится?","options":["m. omohyoidea","m. plathysma","m. scalene anterior","m. Sternoclaidomastoideus"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"},{"id":"q250","topicId":8,"srcTopic":"Мышцы головы и шеи","text":"К надподъязычным мышцам шеи относится?","options":["m. digastricus","m. omohyoidea","m. thyreohyoidea","m. sternoclaidomastoideus"],"correctIndex":0,"difficulty":0,"system":"head_neck_muscles"}];
(function(){
'use strict';

var TOPIC_DEFS = [
  {id:1,name:"Позвоночник и грудная клетка",desc:"Шейные, грудные и поясничные позвонки, крестец, грудина и рёбра.",icon:"01"},
  {id:2,name:"Верхняя конечность",desc:"Ключица, лопатка, плечевая, локтевая, лучевая кости и скелет кисти.",icon:"02"},
  {id:3,name:"Нижняя конечность и таз",desc:"Тазовая, бедренная, берцовые кости, надколенник и кости стопы.",icon:"03"},
  {id:4,name:"Общая остеология",desc:"Строение кости как органа, рост в длину и ширину, виды костной ткани.",icon:"04"},
  {id:5,name:"Кости черепа",desc:"Затылочная, лобная, клиновидная и височная кости.",icon:"05"},
  {id:6,name:"Мышцы туловища и диафрагма",desc:"Мышцы груди, диафрагма, брюшная стенка, паховый канал и спина.",icon:"06"},
  {id:7,name:"Мышцы конечностей",desc:"Мышцы плечевого пояса, плеча, предплечья, таза, бедра и голени.",icon:"07"},
  {id:8,name:"Мышцы головы и шеи",desc:"Жевательные и мимические мышцы, поверхностная и средняя группы шеи.",icon:"08"}
];

var ADJACENT_TOPICS = {
  1:[1, 4, 5],
  2:[2, 3, 4],
  3:[3, 2, 4],
  4:[4, 1, 2, 3],
  5:[5, 8, 1],
  6:[6, 7, 1],
  7:[7, 6, 2, 3],
  8:[8, 5, 6]
};

var RANK_LABELS = {
  SS:'Безупречно',
  S:'Почти идеал',
  A:'Хорошо',
  B:'Средне',
  C:'На грани',
  D:'Не прошел'
};

var DIFF_LABELS = ['Уровень 1 / 4','Уровень 2 / 4','Уровень 3 / 4','Уровень 4 / 4'];

var STORE_KEY = 'anatomy250.state.v1';

var QUOTES = [
  {text:'Врач без анатомии — не только бесполезен, но и вреден.',author:'Е. О. Мухин'},
  {text:'Анатомия — это основа и путеводная звезда всей медицины.',author:'Н. И. Пирогов'},
  {text:'Врач, не знающий устройства тела, похож на картографа без карты.',author:'Гиппократ'},
  {text:'Изучай сначала науку, потом практику. Наблюдение без знания ослепляет.',author:'Леонардо да Винчи'},
  {text:'То, что мы называем природой человека, начинается с точности в деталях.',author:'Андреас Везалий'},
  {text:'Мозг — не сосуд, который нужно наполнить, а огонь, который нужно зажечь.',author:'Плутарх'},
  {text:'Каждая кость и мышца имеют свой смысл. Пойми логику формы — запомнишь название.',author:'Анатомическая школа'},
  {text:'Пока мы откладываем жизнь, она проходит. Начните с одного вопроса.',author:'Сенека'},
  {text:'Учиться и не размышлять — бесполезно. Размышлять и не учиться — опасно.',author:'Конфуций'},
  {text:'В жизни нет ничего, чего нужно бояться. Есть только то, что нужно понять.',author:'Мария Кюри'},
  {text:'Воля — это умение выбирать между желанием сейчас и результатом потом.',author:'Аристотель'},
  {text:'Медицина — не только наука, но и искусство наблюдать человека целиком.',author:'Парацельс'}
];

function qs(selector,root){ return (root || document).querySelector(selector); }
function qsa(selector,root){ return Array.prototype.slice.call((root || document).querySelectorAll(selector)); }
function clamp(value,min,max){ return Math.min(max,Math.max(min,value)); }
function pad2(value){ return value < 10 ? '0' + value : '' + value; }
function easeOutCubic(t){ return 1 - Math.pow(1 - t,3); }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g,function(ch){
    if(ch === '&') return '&amp;';
    if(ch === '<') return '&lt;';
    if(ch === '>') return '&gt;';
    if(ch === '"') return '&quot;';
    return '&#39;';
  });
}
function cryptoRand(){
  if(window.crypto && window.crypto.getRandomValues){
    var buf = new Uint32Array(1);
    window.crypto.getRandomValues(buf);
    return buf[0] / 4294967296;
  }
  return Math.random();
}
function shuffleArray(source){
  var arr = source.slice();
  for(var i = arr.length - 1;i > 0;i--){
    var j = Math.floor(cryptoRand() * (i + 1));
    var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}
function formatClock(ms){
  var total = Math.max(0,Math.floor(ms / 1000));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  if(h > 0) return h + ':' + pad2(m) + ':' + pad2(s);
  return pad2(m) + ':' + pad2(s);
}
function formatLong(ms){
  var total = Math.max(0,Math.round(ms / 1000));
  var h = Math.floor(total / 3600);
  var m = Math.floor((total % 3600) / 60);
  var s = total % 60;
  if(h > 0) return h + ' ч ' + m + ' мин';
  if(m > 0) return m + ' мин ' + s + ' сек';
  return s + ' сек';
}
function formatDate(iso){
  try{
    var d = new Date(iso);
    if(isNaN(d.getTime())) return '';
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear() + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }catch(err){ return ''; }
}

var byId = Object.create(null);
QUESTIONS.forEach(function(q){ byId[q.id] = q; });

function defaultState(){
  return {
    version:1,
    meta:{},
    marked:[],
    records:{
      test:{rank:null,pct:0,timeMs:0,maxStreak:0,series:0,correct:0,total:0},
      marathon:{rank:null,pct:0,timeMs:0,maxStreak:0,series:0,correct:0,total:0}
    },
    history:[],
    settings:{marathonCount:100},
    unseenQueue:[],
    lastRunIds:[],
    runSeries:0
  };
}

function validRank(rank){
  return rank === 'SS' || rank === 'S' || rank === 'A' || rank === 'B' || rank === 'C' || rank === 'D';
}

function mergeRecord(base,saved){
  var out = {
    rank: saved && validRank(saved.rank) ? saved.rank : null,
    pct: saved ? clamp(Number(saved.pct) || 0,0,100) : 0,
    timeMs: saved ? Math.max(0,Number(saved.timeMs) || 0) : 0,
    maxStreak: saved ? Math.max(0,Number(saved.maxStreak) || 0) : 0,
    series: saved ? Math.max(0,Number(saved.series) || 0) : 0,
    correct: saved ? Math.max(0,Number(saved.correct) || 0) : 0,
    total: saved ? Math.max(0,Number(saved.total) || 0) : 0
  };
  return out;
}

function loadState(){
  var base = defaultState();
  var saved = null;
  try{
    var raw = localStorage.getItem(STORE_KEY);
    if(raw) saved = JSON.parse(raw);
  }catch(err){ saved = null; }
  if(!saved || typeof saved !== 'object') return base;
  var out = base;
  if(saved.meta && typeof saved.meta === 'object') out.meta = saved.meta;
  if(Array.isArray(saved.marked)){
    var seen = Object.create(null);
    out.marked = saved.marked.filter(function(id){
      if(typeof id !== 'string' || !byId[id] || seen[id]) return false;
      seen[id] = true;
      return true;
    });
  }
  if(saved.records && typeof saved.records === 'object'){
    out.records.test = mergeRecord(base.records.test,saved.records.test);
    out.records.marathon = mergeRecord(base.records.marathon,saved.records.marathon);
  }
  if(Array.isArray(saved.history)){
    out.history = saved.history.filter(function(entry){
      return entry && typeof entry === 'object' && typeof entry.rank === 'string';
    }).slice(0,40);
  }
  if(saved.settings && typeof saved.settings === 'object'){
    out.settings.marathonCount = clamp(Math.round(Number(saved.settings.marathonCount) || 100),50,247);
  }
  if(Array.isArray(saved.unseenQueue)){
    out.unseenQueue = saved.unseenQueue.filter(function(id){ return typeof id === 'string' && !!byId[id]; });
  }
  if(Array.isArray(saved.lastRunIds)){
    out.lastRunIds = saved.lastRunIds.filter(function(id){ return typeof id === 'string' && !!byId[id]; }).slice(0,247);
  }
  out.runSeries = Math.max(0,Math.round(Number(saved.runSeries) || 0));
  return out;
}

var state = loadState();
var appState = {screen:'menu',recordTab:'test',resultTab:'summary',previewTopic:1,modalOpen:false,paneTimer:0,recordTimer:0,startToken:0,loaderTimer:0,quotePending:false};
var nav = {depth:0};
var session = null;
var lastSessionInfo = null;
var lastSummary = null;
var marathonCount = state.settings.marathonCount;
var rafId = null;
var toastTimer = 0;
var modalState = null;
var lastFocused = null;
var quoteIndex = 0;


var space = null;
var prefersReducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

function persist(){
  try{
    localStorage.setItem(STORE_KEY,JSON.stringify(state));
  }catch(err){
    /* Storage can be disabled for file:// in some browsers. The app keeps working in memory. */
  }
}

function metaFor(id){
  var m = state.meta[id];
  if(!m || typeof m !== 'object'){
    m = {seenCount:0,lastCorrectIndex:null,avgResponseTimeMs:0,errorCount:0,correctCount:0,answeredCount:0};
    state.meta[id] = m;
  }
  if(typeof m.seenCount !== 'number') m.seenCount = 0;
  if(typeof m.errorCount !== 'number') m.errorCount = 0;
  if(typeof m.correctCount !== 'number') m.correctCount = 0;
  if(typeof m.answeredCount !== 'number') m.answeredCount = 0;
  if(typeof m.avgResponseTimeMs !== 'number') m.avgResponseTimeMs = 0;
  if(typeof m.lastCorrectIndex !== 'number') m.lastCorrectIndex = null;
  return m;
}

function topicQuestions(topicId){
  return QUESTIONS.filter(function(q){ return q.topicId === topicId; });
}

function topicStats(topicId){
  var list = topicQuestions(topicId);
  var correct = 0;
  var attempts = 0;
  var answered = 0;
  var masterySum = 0;
  for(var i = 0;i < list.length;i++){
    var m = state.meta[list[i].id];
    if(!m) continue;
    var c = Number(m.correctCount) || 0;
    var e = Number(m.errorCount) || 0;
    correct += c;
    attempts += c + e;
    if(c + e > 0){
      answered++;
      masterySum += (c / (c + e));
    }
  }
  return {
    total:list.length,
    correct:correct,
    attempts:attempts,
    answered:answered,
    pct:list.length > 0 ? Math.round((masterySum / list.length) * 100) : 0
  };
}

function topicName(topicId){
  var t = TOPIC_DEFS.filter(function(x){ return x.id === topicId; })[0];
  return t ? t.name : 'Анатомия';
}

/* Переход между экранами всегда мгновенный: плавный scroll-behavior здесь
   прокручивал бы фон и создавал ощущение «уехавшей» страницы. */
function scrollToTop(){
  var sr = qs('#scrollRoot');
  if(sr && sr.scrollTop > 0) sr.scrollTop = 0;
  if(window.scrollY > 0) window.scrollTo(0,0);
}

function setScreen(name){
  appState.screen = name;
  qsa('.screen').forEach(function(section){
    section.classList.toggle('is-active',section.getAttribute('data-screen') === name);
  });
  document.body.setAttribute('data-screen',name);
  scrollToTop();
}

/* ---------- навигация и системная кнопка «назад» ---------- */
function historyPush(name){
  var depth = nav.depth + 1;
  try{
    history.pushState({physio:name,depth:depth},'');
    nav.depth = depth;
  }catch(err){
    /* file:// и приватный режим могут запрещать History API — приложение работает как обычно. */
  }
}

function historyReplace(name){
  try{ history.replaceState({physio:name,depth:nav.depth},''); }catch(err){}
}

function initHistory(){
  try{ if('scrollRestoration' in history) history.scrollRestoration = 'manual'; }catch(err){}
  try{
    history.replaceState({physio:'menu',depth:0},'');
    // Буферная запись: системный свайп/кнопка «назад» остаётся внутри приложения.
    history.pushState({physio:'menu',depth:0},'');
  }catch(err){}
  nav.depth = 0;
  window.addEventListener('popstate',handlePopState);
}

function handlePopState(event){
  var st = event.state || {};
  if(session && session.active){
    historyPush('quiz');
    setScreen('quiz');
    return;
  }
  if(session && !session.active && appState.screen === 'quiz'){
    historyPush('quiz');
    return;
  }
  if(appState.modalOpen) closeModal(false);
  var target = st.physio;
  if(!target || target === 'quiz') target = 'menu';
  navigate(target,{fromHistory:true});
}

function goBack(fallback){
  var target = fallback || 'menu';
  nav.depth = target === 'menu' ? 0 : Math.max(0, nav.depth - 1);
  historyReplace(target);
  navigate(target,{fromHistory:true});
}

function goHome(){
  try{ history.replaceState({physio:'menu',depth:0},''); }catch(err){}
  nav.depth = 0;
  try{ history.pushState({physio:'menu',depth:0},''); }catch(err){}
  navigate('menu',{fromHistory:true});
}

function navigate(name,opts){
  opts = opts || {};
  if(!opts.fromHistory){
    if(opts.replace) historyReplace(name);
    else historyPush(name);
  }
  if(name === 'menu'){
    state.runSeries = 0;
    persist();
    setScreen('menu');
    renderMenu();
    if(appState.quotePending){
      appState.quotePending = false;
      rotateQuote();
    }
    return;
  }
  if(name === 'marathon'){
    syncMarathonUI(false);
  }
  if(name === 'topics'){
    renderTopics();
  }
  if(name === 'topic'){
    renderTopicPreview();
  }
  if(name === 'marked'){
    renderMarked();
  }
  if(name === 'history'){
    renderHistory();
  }
  setScreen(name);
}

function showToast(text){
  var toast = qs('#toast');
  if(!toast) return;
  toast.textContent = text;
  toast.classList.add('show');
  if(toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){
    toast.classList.remove('show');
    toastTimer = 0;
  },2200);
}

var LOADER_DELAY = 620;
var QUESTION_MS = 30000;
var TIMER_CIRC = 119.38;
function showLoader(title,sub){
  var el = qs('#loader');
  if(!el) return;
  var t = qs('#loaderTitle');
  var s = qs('#loaderSub');
  if(t) t.textContent = title || 'Загрузка';
  if(s) s.textContent = sub || '';
  if(appState.loaderTimer){
    clearTimeout(appState.loaderTimer);
    appState.loaderTimer = 0;
  }
  el.hidden = false;
  el.classList.remove('is-out');
}
function hideLoader(){
  var el = qs('#loader');
  if(!el || el.hidden) return;
  el.classList.add('is-out');
  if(appState.loaderTimer) clearTimeout(appState.loaderTimer);
  appState.loaderTimer = setTimeout(function(){
    appState.loaderTimer = 0;
    el.hidden = true;
    el.classList.remove('is-out');
  },280);
}

function animateNumber(el,target,options){
  if(!el) return;
  options = options || {};
  var duration = typeof options.duration === 'number' ? options.duration : 720;
  var suffix = options.suffix || '';
  var from = Number(el.getAttribute('data-value'));
  if(!isFinite(from)){
    from = Number(String(el.textContent).replace(/[^\d.-]/g,'')) || 0;
  }
  if(el._numRaf) cancelAnimationFrame(el._numRaf);
  if(el._numTimer){ clearTimeout(el._numTimer); el._numTimer = 0; }
  var token = (el._numToken || 0) + 1;
  el._numToken = token;
  el.setAttribute('data-value',String(target));
  if(duration <= 0){
    el.textContent = String(target) + suffix;
    el._numRaf = 0;
    return;
  }
  var start = performance.now();
  function step(now){
    var p = clamp((now - start) / duration,0,1);
    var value = from + (target - from) * easeOutCubic(p);
    el.textContent = String(Math.round(value)) + suffix;
    if(p < 1){
      el._numRaf = requestAnimationFrame(step);
    }else{
      el.textContent = String(target) + suffix;
      el._numRaf = 0;
    }
  }
  el._numRaf = requestAnimationFrame(step);
  el._numTimer = setTimeout(function(){
    el._numTimer = 0;
    if(el._numToken !== token) return;
    if(Number(el.getAttribute('data-value')) !== target) return;
    el.textContent = String(target) + suffix;
    el._numRaf = 0;
  },duration + 80);
}

function openModal(options){
  var modal = qs('#modal');
  if(!modal) return;
  modalState = options || {};
  lastFocused = document.activeElement;
  var title = qs('#modalTitle');
  var body = qs('#modalBody');
  var confirm = qs('#modalConfirm');
  var cancel = qs('#modalCancel');
  var mark = qs('#modalMark');
  title.textContent = modalState.title || 'Подтверждение';
  body.innerHTML = modalState.html || ('<p>' + escapeHTML(modalState.message || '') + '</p>');
  confirm.textContent = modalState.confirmText || 'ОК';
  cancel.textContent = modalState.cancelText || 'Отмена';
  cancel.hidden = !!modalState.hideCancel;
  confirm.className = 'btn ' + (modalState.danger ? 'btn-danger' : 'btn-primary');
  mark.textContent = modalState.danger ? '!' : 'i';
  mark.classList.toggle('is-info',!modalState.danger);
  modal.hidden = false;
  appState.modalOpen = true;
  document.body.classList.add('modal-open');
  requestAnimationFrame(function(){ confirm.focus(); });
}

function closeModal(restoreFocus){
  var modal = qs('#modal');
  if(!modal || modal.hidden) return;
  modal.hidden = true;
  appState.modalOpen = false;
  modalState = null;
  document.body.classList.remove('modal-open');
  if(restoreFocus && lastFocused && lastFocused.focus){
    try{ lastFocused.focus(); }catch(err){}
  }
  lastFocused = null;
}

function confirmModal(){
  var callback = modalState && modalState.onConfirm;
  closeModal(false);
  if(typeof callback === 'function') callback();
}

function initQuotes(){
  renderQuote(quoteIndex);
}

/* Цитата меняется только после завершённого теста и возврата в главное меню. */
function rotateQuote(){
  if(!QUOTES.length) return;
  quoteIndex = (quoteIndex + 1) % QUOTES.length;
  renderQuote(quoteIndex);
}

function renderQuote(index){
  var q = QUOTES[index % QUOTES.length];
  var text = qs('#quoteText');
  var author = qs('#quoteAuthor');
  if(text) text.textContent = q.text;
  if(author) author.textContent = q.author;
}

/* Звуковые эффекты убраны: тренажёр полностью бесшумный. */
function playSound(){}

/* ---------- procedural deep space ---------- */
function makeStarSprite(innerColor,outerColor){
  var size = 48;
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(size / 2,size / 2,0,size / 2,size / 2,size / 2);
  grad.addColorStop(0,'rgba(255,255,255,1)');
  grad.addColorStop(0.12,innerColor);
  grad.addColorStop(0.36,outerColor);
  grad.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0,0,size,size);
  return c;
}

function makeNebula(c1,c2,c3){
  var size = 512;
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(size / 2,size / 2,0,size / 2,size / 2,size / 2);
  grad.addColorStop(0,c1);
  grad.addColorStop(0.3,c2);
  grad.addColorStop(0.62,c3);
  grad.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0,0,size,size);
  var blobs = [
    [0.31,0.36,0.24,'rgba(130,84,255,.36)'],
    [0.66,0.55,0.28,'rgba(40,180,210,.22)'],
    [0.47,0.72,0.18,'rgba(230,90,180,.18)'],
    [0.58,0.27,0.16,'rgba(255,196,120,.14)']
  ];
  for(var i = 0;i < blobs.length;i++){
    var b = blobs[i];
    var bx = size * b[0], by = size * b[1], br = size * b[2];
    var bg = g.createRadialGradient(bx,by,0,bx,by,br);
    bg.addColorStop(0,b[3]);
    bg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle = bg;
    g.fillRect(bx - br,by - br,br * 2,br * 2);
  }
  return c;
}


function makeGalaxySprite(w,h){
  var size = Math.ceil(Math.min(2900,Math.max(w,h) * 1.55));
  var c = document.createElement('canvas');
  c.width = size; c.height = size;
  var g = c.getContext('2d');
  var cx = size / 2, cy = size / 2;
  var angle = -0.58;
  var ca = Math.cos(angle), sa = Math.sin(angle);

  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  g.scale(1,0.26);
  var rg = g.createRadialGradient(0,0,0,0,0,size * 0.46);
  rg.addColorStop(0,'rgba(212,196,255,.34)');
  rg.addColorStop(0.28,'rgba(138,122,255,.22)');
  rg.addColorStop(0.62,'rgba(74,132,226,.08)');
  rg.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle = rg;
  g.beginPath(); g.arc(0,0,size * 0.46,0,Math.PI * 2); g.fill();

  var clouds = [
    [0.2,0.02,0.15,'rgba(255,118,214,.18)'],
    [-0.16,-0.03,0.19,'rgba(78,224,255,.15)'],
    [0.03,0.05,0.09,'rgba(255,206,132,.20)'],
    [0.34,-0.02,0.1,'rgba(150,120,255,.16)']
  ];
  for(var ci = 0;ci < clouds.length;ci++){
    var cl = clouds[ci];
    var gx = size * cl[0], gy = size * cl[1], gr = size * cl[2];
    var gg = g.createRadialGradient(gx,gy,0,gx,gy,gr);
    gg.addColorStop(0,cl[3]);
    gg.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle = gg;
    g.beginPath(); g.arc(gx,gy,gr,0,Math.PI * 2); g.fill();
  }
  g.restore();

  /* тёмные пылевые полосы вдоль диска — глубина и объём */
  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  for(var d = 0; d < 3; d++){
    var laneY = (d - 1) * size * 0.026 + (Math.random() - 0.5) * size * 0.008;
    var laneR = size * (0.29 + Math.random() * 0.1);
    var laneX = (Math.random() - 0.5) * size * 0.1;
    g.fillStyle = 'rgba(3,5,14,' + (0.2 + Math.random() * 0.16).toFixed(2) + ')';
    g.beginPath(); g.ellipse(laneX,laneY,laneR,size * 0.01,0,0,Math.PI * 2); g.fill();
  }
  g.restore();

  var palette = ['rgba(255,255,255,','rgba(198,220,255,','rgba(178,240,255,','rgba(255,206,240,','rgba(255,232,190,'];
  var count = Math.round(size * 1.05);
  for(var i = 0;i < count;i++){
    var along = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    var across = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    var lx = along * size * 0.46;
    var ly = across * size * 0.075;
    var px = cx + lx * ca - ly * sa;
    var py = cy + lx * sa + ly * ca;
    var pr = 0.45 + Math.random() * 1.1;
    var pa = 0.1 + Math.random() * 0.34;
    g.fillStyle = palette[(Math.random() * palette.length) | 0] + pa.toFixed(3) + ')';
    g.fillRect(px,py,pr,pr);
  }
  var bright = Math.max(6,Math.round(size * 0.006));
  for(var j = 0;j < bright;j++){
    var a2 = (Math.random() * 2 - 1);
    var b2 = (Math.random() * 2 - 1) * 0.5;
    var lx2 = a2 * size * 0.44, ly2 = b2 * size * 0.075;
    var x2 = cx + lx2 * ca - ly2 * sa;
    var y2 = cy + lx2 * sa + ly2 * ca;
    var rr = 1.1 + Math.random() * 1.5;
    var col = palette[(Math.random() * palette.length) | 0];
    var bg2 = g.createRadialGradient(x2,y2,0,x2,y2,rr * 2.2);
    bg2.addColorStop(0,col + '0.4)');
    bg2.addColorStop(1,col + '0)');
    g.fillStyle = bg2;
    g.beginPath(); g.arc(x2,y2,rr * 2.2,0,Math.PI * 2); g.fill();
  }

  /* ядро: мягкое свечение и звёздный блик */
  g.save();
  g.translate(cx,cy);
  g.rotate(angle);
  var core = g.createRadialGradient(0,0,0,0,0,size * 0.11);
  core.addColorStop(0,'rgba(255,252,244,.42)');
  core.addColorStop(0.22,'rgba(238,222,255,.22)');
  core.addColorStop(0.6,'rgba(178,150,255,.09)');
  core.addColorStop(1,'rgba(120,110,255,0)');
  g.fillStyle = core;
  g.beginPath(); g.arc(0,0,size * 0.11,0,Math.PI * 2); g.fill();
  var flareH = g.createLinearGradient(-size * 0.24,0,size * 0.24,0);
  flareH.addColorStop(0,'rgba(255,255,255,0)');
  flareH.addColorStop(0.5,'rgba(255,248,232,.19)');
  flareH.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle = flareH;
  g.fillRect(-size * 0.24,-size * 0.0022,size * 0.48,size * 0.0044);
  g.rotate(Math.PI / 2);
  var flareV = g.createLinearGradient(-size * 0.14,0,size * 0.14,0);
  flareV.addColorStop(0,'rgba(255,255,255,0)');
  flareV.addColorStop(0.5,'rgba(240,236,255,.11)');
  flareV.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle = flareV;
  g.fillRect(-size * 0.14,-size * 0.0016,size * 0.28,size * 0.0032);
  g.restore();
  return c;
}

function initSpace(){
  var canvas = qs('#space');
  var staticCanvas = qs('#spaceStatic');
  if(!canvas || !staticCanvas) return;
  var ctx = canvas.getContext('2d',{alpha:true});
  var staticCtx = staticCanvas.getContext('2d',{alpha:true});
  if(!ctx || !staticCtx) return;
  var sprites = {
    far:makeStarSprite('rgba(168,192,255,.95)','rgba(90,120,230,.36)'),
    mid:makeStarSprite('rgba(208,226,255,.98)','rgba(110,170,255,.42)'),
    near:makeStarSprite('rgba(255,255,255,1)','rgba(180,220,255,.5)'),
    violet:makeNebula('rgba(126,84,255,.34)','rgba(96,66,220,.17)','rgba(60,30,140,.045)'),
    teal:makeNebula('rgba(50,215,205,.22)','rgba(40,150,210,.12)','rgba(30,70,160,.03)'),
    rose:makeNebula('rgba(236,96,190,.24)','rgba(160,60,200,.12)','rgba(90,30,150,.03)')
  };
  var tints = [
    makeStarSprite('rgba(255,255,255,1)','rgba(178,205,255,.5)'),
    makeStarSprite('rgba(205,250,255,1)','rgba(90,200,255,.45)'),
    makeStarSprite('rgba(255,215,245,1)','rgba(235,130,215,.4)'),
    makeStarSprite('rgba(255,238,205,1)','rgba(255,190,120,.4)')
  ];
  space = {
    canvas:canvas,
    ctx:ctx,
    staticCanvas:staticCanvas,
    staticCtx:staticCtx,
    w:0,h:0,dpr:1,
    layers:[],
    dust:[],
    sprites:sprites,
    tints:tints,
    galaxy:null,
    galaxyKey:0,
    last:0,
    resizeTimer:0
  };
  resizeSpace();
  // Ресайз меняет только размеры полотна, но не пересоздаёт звёздное небо:
  // мобильные браузеры дёргают innerHeight при скрытии адресной строки, и раньше
  // это заставляло фон «перескакивать» во время прокрутки.
  window.addEventListener('resize',function(){
    if(!space) return;
    if(space.resizeTimer) clearTimeout(space.resizeTimer);
    space.resizeTimer = setTimeout(function(){
      space.resizeTimer = 0;
      resizeSpace();
    },180);
  },{passive:true});
  rafId = requestAnimationFrame(frame);
  // rAF замирает в фоновой вкладке — отсчёт всё равно идёт от performance.now().
  setInterval(function(){
    updateQuizTimer(performance.now());
  },250);
}

function resizeSpace(){
  if(!space) return;
  var w = Math.max(1,window.innerWidth);
  var h = Math.max(1,window.innerHeight);
  var coarse = !!(window.matchMedia && window.matchMedia('(hover:none)').matches);
  var compact = coarse || w < 900;
  // на телефонах рендерим в 1.5x — картинка та же, нагрузка ниже почти вдвое
  var dpr = Math.min(compact ? 1.5 : 2,window.devicePixelRatio || 1);
  // Изменения только по высоте — это адресная строка или экранная клавиатура,
  // а не настоящий ресайз. Фон в этот момент пересобирать нельзя.
  if(space.w && dpr === space.dpr && Math.abs(w - space.w) < 24 && Math.abs(h - space.h) < 90){
    return;
  }
  var first = !space.w;
  var oldW = space.w || w;
  var oldH = space.h || h;
  space.w = w; space.h = h; space.dpr = dpr;
  var canvases = [space.staticCanvas,space.canvas];
  for(var ci = 0;ci < canvases.length;ci++){
    var cv = canvases[ci];
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
  }
  space.ctx.setTransform(dpr,0,0,dpr,0,0);
  space.staticCtx.setTransform(dpr,0,0,dpr,0,0);
  if(first){
    space.layers = compact
      ? [
          createStarLayer(120,0.55,6,12,'far',0.42,1.25),
          createStarLayer(65,1.2,16,28,'mid',0.64,2.05),
          createStarLayer(28,2.15,34,58,'near',0.88,2.85)
        ]
      : [
          createStarLayer(180,0.55,6,12,'far',0.44,1.25),
          createStarLayer(96,1.25,16,28,'mid',0.68,2.05),
          createStarLayer(42,2.2,34,58,'near',0.92,2.85)
        ];
    space.dust = [];
    var dustCount = compact ? 18 : 34;
    for(var i = 0;i < dustCount;i++){
      space.dust.push({
        x:Math.random() * w,
        y:Math.random() * h,
        vx:(Math.random() - 0.5) * 5,
        vy:4 + Math.random() * 10,
        r:0.45 + Math.random() * 1.1,
        alpha:0.08 + Math.random() * 0.18
      });
    }
  }else{
    var sx = w / oldW, sy = h / oldH;
    for(var li = 0;li < space.layers.length;li++){
      var stars = space.layers[li].stars;
      for(var si = 0;si < stars.length;si++){
        stars[si].x *= sx;
        stars[si].y *= sy;
      }
    }
    for(var di = 0;di < space.dust.length;di++){
      space.dust[di].x *= sx;
      space.dust[di].y *= sy;
    }
  }
  var gkey = Math.round(Math.max(w,h) / 96);
  if(!space.galaxy || space.galaxyKey !== gkey){
    space.galaxy = makeGalaxySprite(w,h);
    space.galaxyKey = gkey;
  }
  renderStaticSpace();
}

function renderStaticSpace(){
  if(!space) return;
  var ctx = space.staticCtx;
  var w = space.w, h = space.h;
  ctx.setTransform(space.dpr,0,0,space.dpr,0,0);
  ctx.clearRect(0,0,w,h);
  var size = Math.max(w,h) * 1.02;
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = 0.44;
  ctx.drawImage(space.sprites.violet,w * 0.16 - size / 2,h * 0.24 - size / 2,size,size);
  ctx.globalAlpha = 0.33;
  ctx.drawImage(space.sprites.teal,w * 0.84 - size / 2,h * 0.74 - size / 2,size,size);
  var size3 = size * 0.78;
  ctx.globalAlpha = 0.21;
  ctx.drawImage(space.sprites.rose,w * 0.56 - size3 / 2,h * 0.46 - size3 / 2,size3,size3);
  if(space.galaxy){
    var gs = Math.max(w,h) * 1.15;
    ctx.save();
    ctx.translate(w / 2,h / 2);
    ctx.rotate(-0.055);
    ctx.globalAlpha = 0.82;
    ctx.drawImage(space.galaxy,-gs / 2,-gs / 2,gs,gs);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

function pickStarTint(){
  var r = Math.random();
  if(r < 0.66) return 0;
  if(r < 0.79) return 1;
  if(r < 0.9) return 2;
  return 3;
}

function createStarLayer(count,radius,speedMin,speedMax,spriteName,alpha,glowScale){
  var stars = [];
  for(var i = 0;i < count;i++){
    stars.push({
      x:Math.random() * space.w,
      y:Math.random() * space.h,
      r:radius * (0.55 + Math.random() * 0.75),
      vy:speedMin + Math.random() * (speedMax - speedMin),
      vx:(Math.random() - 0.5) * 7,
      phase:Math.random() * Math.PI * 2,
      twinkle:0.55 + Math.random() * 1.35,
      tint:pickStarTint()
    });
  }
  return {stars:stars,alpha:alpha,sprite:space.sprites[spriteName],glowScale:glowScale};
}

function drawSpace(now,dt){
  if(!space) return;
  var ctx = space.ctx;
  var w = space.w, h = space.h;
  var t = now / 1000;
  var speedScale = prefersReducedMotion ? 0.22 : 1;
  ctx.clearRect(0,0,w,h);
  ctx.globalCompositeOperation = 'lighter';
  for(var l = 0;l < space.layers.length;l++){
    var layer = space.layers[l];
    var stars = layer.stars;
    for(var i = 0;i < stars.length;i++){
      var s = stars[i];
      s.y += s.vy * speedScale * dt / 1000;
      s.x += s.vx * speedScale * dt / 1000;
      if(s.y > h + 12){ s.y = -12; s.x = Math.random() * w; }
      if(s.x > w + 12){ s.x = -12; }
      if(s.x < -12){ s.x = w + 12; }
      var tw = 0.72 + 0.28 * Math.sin(t * s.twinkle + s.phase);
      var glow = s.r * layer.glowScale;
      ctx.globalAlpha = layer.alpha * tw;
      ctx.drawImage(space.tints[s.tint] || layer.sprite,s.x - glow,s.y - glow,glow * 2,glow * 2);
    }
  }

  ctx.globalCompositeOperation = 'lighter';
  for(var d = 0;d < space.dust.length;d++){
    var p = space.dust[d];
    p.y += p.vy * speedScale * dt / 1000;
    p.x += p.vx * speedScale * dt / 1000;
    if(p.y > h + 4){ p.y = -4; p.x = Math.random() * w; }
    if(p.x > w + 4) p.x = -4;
    if(p.x < -4) p.x = w + 4;
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = 'rgba(210,225,255,1)';
    ctx.fillRect(p.x,p.y,p.r,p.r);
  }

  if(!space.meteors) space.meteors = [];
  if(space.meteors.length < 2 && Math.random() < dt / 9000){
    space.meteors.push({
      x: w * (0.08 + Math.random() * 0.84),
      y: h * Math.random() * 0.3,
      vx: 320 + Math.random() * 260,
      vy: 120 + Math.random() * 90,
      life: 0,
      ttl: 0.9 + Math.random() * 0.5,
      hue: ['150,230,255','255,168,236','255,214,150'][Math.floor(Math.random() * 3)],
      tint: 1 + Math.floor(Math.random() * 3)
    });
  }
  for(var mi = space.meteors.length - 1; mi >= 0; mi--){
    var mt = space.meteors[mi];
    mt.life += dt / 1000;
    var k = mt.life / mt.ttl;
    if(k >= 1){
      space.meteors.splice(mi,1);
      continue;
    }
    var mx = mt.x + mt.vx * mt.life;
    var my = mt.y + mt.vy * mt.life;
    var tailX = mx - mt.vx * 0.17;
    var tailY = my - mt.vy * 0.17;
    var fade = Math.sin(Math.PI * k);
    var mg = ctx.createLinearGradient(mx,my,tailX,tailY);
    mg.addColorStop(0,'rgba(255,255,255,' + (0.85 * fade).toFixed(3) + ')');
    mg.addColorStop(0.38,'rgba(' + mt.hue + ',' + (0.42 * fade).toFixed(3) + ')');
    mg.addColorStop(1,'rgba(' + mt.hue + ',0)');
    ctx.globalAlpha = 1;
    ctx.strokeStyle = mg;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(mx,my);
    ctx.lineTo(tailX,tailY);
    ctx.stroke();
    ctx.globalAlpha = 0.55 * fade;
    ctx.drawImage(space.tints[mt.tint] || space.sprites.teal,mx - 18,my - 18,36,36);
  }

  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
}

function frame(now){
  rafId = requestAnimationFrame(frame);
  if(!space) return;
  var dt = space.last ? Math.min(64,now - space.last) : 16;
  space.last = now;
  drawSpace(now,dt);
  updateQuizTimer(now);
}

function pluralQuestions(n){
  var abs = Math.abs(n) % 100;
  var last = abs % 10;
  if(abs > 10 && abs < 20) return n + ' вопросов';
  if(last === 1) return n + ' вопрос';
  if(last >= 2 && last <= 4) return n + ' вопроса';
  return n + ' вопросов';
}

function renderMenu(){
  updateMarkedBadge();
  renderRecords();
}

function updateMarkedBadge(){
  var badge = qs('#markedBadge');
  if(badge) badge.textContent = String(state.marked.length);
  var wrap = badge ? badge.parentElement : null;
  if(wrap){
    wrap.setAttribute('aria-label','Сохранено вопросов: ' + state.marked.length);
  }
}

function renderRecords(){
  var panel = qs('#recordPanel');
  if(!panel) return;
  var isTest = appState.recordTab === 'test';
  panel.classList.remove('tab-out');
  qsa('.seg-btn').forEach(function(btn){
    var active = btn.getAttribute('data-tab') === appState.recordTab;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-selected',active ? 'true' : 'false');
    btn.setAttribute('tabindex',active ? '0' : '-1');
  });
  var r = isTest ? state.records.test : state.records.marathon;
  if(!r || !r.rank){
    panel.innerHTML =
      '<div class="record-empty">' +
        '<div><strong>' + (isTest ? 'Обычный тест ещё не пройден' : 'Марафон ещё не пройден') + '</strong>' +
        '<p>' + (isTest
          ? 'Соберите 25 ответов, удержите серию огоньков и поставьте первый личный рекорд.'
          : 'Выберите дистанцию от 50 до 247 вопросов и проверьте выносливость на длинной серии.') + '</p></div>' +
        '<span class="record-empty-mark" aria-hidden="true">◇</span>' +
      '</div>';
    return;
  }
  var rankClass = 'rank-' + r.rank;
  var seriesHTML = '';
  if(isTest && r.rank === 'SS' && r.series > 0){
    seriesHTML = '<span class="record-series">× ' + r.series + ' <small>серия SS</small></span>';
  }
  var caption = isTest
    ? (r.rank === 'SS' ? 'Идеальные прохождения подряд без выхода в меню' : 'Лучший результат по серии, проценту и времени')
    : 'Лучший результат по проценту и времени';
  var thirdLabel = isTest ? 'Лучший тест' : 'Дистанция';
  var thirdValue = isTest
    ? ((r.correct || 0) + ' / ' + (r.total || 0))
    : (pluralQuestions(r.total || 0));
  panel.innerHTML =
    '<div class="record-main">' +
      '<div class="rank-badge ' + rankClass + '">' + r.rank + '</div>' +
      '<div class="record-summary">' +
        '<span class="record-label">Лучший ранг</span>' +
        '<strong><span>' + r.rank + '</span>' + seriesHTML + '</strong>' +
        '<span class="record-caption">' + caption + '</span>' +
      '</div>' +
      '<div class="record-score"><strong id="recPct" data-value="0">0%</strong><span>точность</span></div>' +
    '</div>' +
    '<div class="record-stats">' +
      '<div class="record-stat"><span>Лучшее время</span><strong>' + formatLong(r.timeMs) + '</strong></div>' +
      '<div class="record-stat"><span>Макс. серия огоньков</span><strong>🔥 × ' + (r.maxStreak || 0) + '</strong></div>' +
      '<div class="record-stat"><span>' + thirdLabel + '</span><strong>' + thirdValue + '</strong></div>' +
    '</div>';
  animateNumber(qs('#recPct'),r.pct,{suffix:'%'});
}

function renderTopics(){
  var grid = qs('#topicGrid');
  if(!grid) return;
  var html = '';
  TOPIC_DEFS.forEach(function(t){
    var stats = topicStats(t.id);
    var touch = stats.attempts > 0 ? ('Затронуто ' + stats.answered + ' из ' + stats.total) : 'Нет ответов';
    html +=
      '<button class="topic-card" type="button" data-action="topic-preview" data-topic="' + t.id + '">' +
        '<span class="topic-top"><span class="topic-index">' + t.icon + '</span><span class="topic-count">' + pluralQuestions(stats.total) + '</span></span>' +
        '<span class="topic-name">' + escapeHTML(t.name) + '</span>' +
        '<span class="topic-desc">' + escapeHTML(t.desc) + '</span>' +
        '<span class="topic-meter"><i data-topic-bar="' + t.id + '"></i></span>' +
        '<span class="topic-foot"><strong data-topic-pct="' + t.id + '" data-value="0">0%</strong><span>' + escapeHTML(touch) + '</span></span>' +
      '</button>';
  });
  grid.innerHTML = html;
  requestAnimationFrame(function(){
    TOPIC_DEFS.forEach(function(t){
      var stats = topicStats(t.id);
      var bar = qs('[data-topic-bar="' + t.id + '"]',grid);
      var pct = qs('[data-topic-pct="' + t.id + '"]',grid);
      if(bar) bar.style.width = stats.pct + '%';
      animateNumber(pct,stats.pct,{suffix:'%',duration:850});
    });
  });
}

function openTopic(topicId){
  appState.previewTopic = topicId;
  navigate('topic');
}

function renderTopicPreview(){
  var t = TOPIC_DEFS.filter(function(x){ return x.id === appState.previewTopic; })[0];
  if(!t) return;
  var stats = topicStats(t.id);
  var count = qs('#topicPreviewCount');
  var title = qs('#topicPreviewTitle');
  var desc = qs('#topicPreviewDesc');
  var meta = qs('#topicPreviewMeta');
  var index = qs('#topicPreviewIndex');
  var pct = qs('#topicPreviewPct');
  var bar = qs('#topicPreviewBar');
  if(index) index.textContent = t.icon;
  if(count) count.textContent = pluralQuestions(stats.total) + ' · раздел ' + t.id + ' из 9';
  if(title) title.textContent = t.name;
  if(desc) desc.textContent = t.desc;
  if(meta){
    meta.textContent = stats.attempts > 0
      ? ('Верно ' + stats.correct + ' из ' + stats.attempts + ' ответов · затронуто ' + stats.answered + ' вопросов')
      : 'Ответов пока нет — начните тест по теме';
  }
  if(pct){
    pct.setAttribute('data-value','0');
    pct.textContent = '0';
    requestAnimationFrame(function(){ animateNumber(pct,stats.pct,{duration:850}); });
  }
  if(bar){
    bar.style.width = '0%';
    requestAnimationFrame(function(){ bar.style.width = stats.pct + '%'; });
  }
}

function renderMarked(){
  var list = qs('#markedList');
  if(!list) return;
  var items = state.marked.map(function(id){ return byId[id]; }).filter(Boolean);
  var count = qs('#markedCount');
  if(count) animateNumber(count,items.length,{duration:450});
  var start = qs('#markedStart');
  var clear = qs('#markedClear');
  if(start) start.disabled = items.length === 0;
  if(clear) clear.disabled = items.length === 0;
  updateMarkedBadge();
  if(!items.length){
    list.innerHTML =
      '<div class="marked-empty">' +
        '<div class="empty-icon" aria-hidden="true">☆</div>' +
        '<h3>Пока пусто</h3>' +
        '<p>Во время теста нажмите «Отметить вопрос» — формулировка сохранится здесь без вариантов ответа. Список хранится на этом устройстве, пока вы его не очистите.</p>' +
      '</div>';
    return;
  }
  var html = '';
  items.forEach(function(q,index){
    html +=
      '<div class="marked-item">' +
        '<span class="marked-num">' + (index + 1) + '</span>' +
        '<div class="marked-copy"><span class="marked-topic">' + escapeHTML(topicName(q.topicId)) + '</span><p>' + escapeHTML(q.text) + '</p></div>' +
        '<button class="marked-remove" type="button" data-action="unmark" data-id="' + q.id + '" aria-label="Убрать вопрос из отмеченных" title="Убрать из отмеченных">×</button>' +
      '</div>';
  });
  list.innerHTML = html;
}

function toggleMarked(){
  if(!session || !session.current) return;
  var id = session.current.q.id;
  var idx = state.marked.indexOf(id);
  if(idx >= 0){
    state.marked.splice(idx,1);
    showToast('Вопрос убран из отмеченных');
  }else{
    state.marked.push(id);
    showToast('Вопрос сохранён — '+ pluralQuestions(state.marked.length) + ' в банке');
  }
  persist();
  updateMarkedBadge();
  renderMarkButton();
  playSound('click');
}

function renderMarkButton(){
  var btn = qs('#markBtn');
  if(!btn || !session || !session.current) return;
  var marked = state.marked.indexOf(session.current.q.id) >= 0;
  btn.classList.toggle('is-marked',marked);
  btn.setAttribute('aria-pressed',marked ? 'true' : 'false');
  btn.setAttribute('aria-label',marked ? 'Снять отметку с вопроса' : 'Отметить вопрос');
  var star = qs('.mark-star',btn);
  var label = qs('.mark-label',btn);
  if(star) star.textContent = marked ? '★' : '☆';
  if(label) label.textContent = marked ? 'Отмечен' : 'Отметить вопрос';
}

function renderHistory(){
  var list = qs('#historyList');
  var totalEl = qs('#historyTotal');
  var clear = qs('#historyClear');
  if(!list) return;
  var entries = state.history.slice();
  if(totalEl) animateNumber(totalEl,entries.length,{duration:420});
  if(clear) clear.disabled = entries.length === 0;
  if(!entries.length){
    list.innerHTML =
      '<div class="history-empty">' +
        '<strong>Архив пока пуст</strong>' +
        'Каждая завершённая сессия появится здесь: ранг, счёт, процент, время и цветовая полоса «прошёл / не прошёл».' +
      '</div>';
    return;
  }
  var html = '';
  entries.forEach(function(entry){
    var errors = Math.max(0,(entry.total || 0) - (entry.correct || 0));
    html +=
      '<div class="history-item">' +
        '<span class="history-rank rank-' + entry.rank + '">' + entry.rank + '</span>' +
        '<div class="history-main"><strong>' + escapeHTML(entry.title || 'Тест') + '</strong>' +
          '<span>' + escapeHTML(formatDate(entry.date)) + ' · ' + formatLong(entry.timeMs) + ' · ошибок: ' + errors + ' · 🔥 ×' + (entry.maxStreak || 0) + '</span></div>' +
        '<div class="hist-score"><strong>' + entry.correct + ' / ' + entry.total + '</strong><span>' + entry.pct + '%</span></div>' +
        '<i class="hist-bar hist-' + entry.rank + '" aria-hidden="true"></i>' +
      '</div>';
  });
  list.innerHTML = html;
}

function mistakesMarkup(summary){
  var mistakes = summary && summary.mistakes ? summary.mistakes : [];
  var letters = ['A','B','C','D'];
  if(!mistakes.length){
    return {
      lead:'Ошибок нет — идеальная сессия, разбирать нечего.',
      html:'<div class="review-empty">Все ответы верные. Можно повышать темп: на вопрос даётся 30 секунд.</div>'
    };
  }
  var html = '';
  mistakes.forEach(function(m){
    var q = byId[m.id];
    if(!q) return;
    var opts = m.options && m.options.length ? m.options : q.options;
    var meta = m.timedOut
      ? ('Время вышло · Верно: ' + letters[m.correctIndex])
      : ('Ваш ответ: ' + (letters[m.chosenIndex] || '—') + ' · Верно: ' + letters[m.correctIndex]);
    html +=
      '<article class="review-item">' +
        '<div class="review-head">' +
          '<span class="review-tag">' + escapeHTML(topicName(q.topicId)) + '</span>' +
          '<span class="review-meta">' + meta + '</span>' +
        '</div>' +
        '<h3>' + escapeHTML(q.text) + '</h3>' +
        '<div class="review-options">';
    opts.forEach(function(opt,i){
      var cls = i === m.correctIndex ? ' is-correct' : (i === m.chosenIndex ? ' is-wrong' : '');
      html += '<div class="review-option' + cls + '"><span>' + letters[i] + '</span><span class="review-opt-text">' + escapeHTML(opt) + '</span></div>';
    });
    html += '</div></article>';
  });
  return {
    lead:'Ошибок ' + mistakes.length + ' из ' + summary.total + '. Ниже формулировка, ваш вариант и верный ответ — проговорите правило, прежде чем идти дальше.',
    html:html
  };
}

function renderMistakesPane(summary){
  var lead = qs('#resultMistakesLead');
  var list = qs('#resultMistakesList');
  if(!list) return;
  var built = mistakesMarkup(summary || lastSummary);
  if(lead) lead.textContent = built.lead;
  list.innerHTML = built.html;
}

function setResultTab(tab,instant){
  var pane = qs('#resultPane');
  var mistakesPane = qs('#resultMistakesPane');
  if(!pane || !mistakesPane) return;
  var showMistakes = tab === 'mistakes';
  var target = showMistakes ? mistakesPane : pane;
  var other = showMistakes ? pane : mistakesPane;
  appState.resultTab = showMistakes ? 'mistakes' : 'summary';
  qsa('.res-tab').forEach(function(btn){
    var active = btn.getAttribute('data-tab') === appState.resultTab;
    btn.classList.toggle('is-active',active);
    btn.setAttribute('aria-selected',active ? 'true' : 'false');
  });
  if(appState.paneTimer){
    clearTimeout(appState.paneTimer);
    appState.paneTimer = 0;
    pane.classList.remove('pane-out');
    mistakesPane.classList.remove('pane-out');
  }
  if(instant){
    other.hidden = true;
    other.classList.remove('pane-out');
    target.hidden = false;
    target.classList.remove('pane-out');
    return;
  }
  if(!target.hidden && other.hidden){
    target.classList.remove('pane-out');
    other.classList.remove('pane-out');
    return;
  }
  other.classList.add('pane-out');
  appState.paneTimer = setTimeout(function(){
    appState.paneTimer = 0;
    other.hidden = true;
    other.classList.remove('pane-out');
    target.hidden = false;
    target.classList.add('pane-out');
    void target.offsetWidth;
    setTimeout(function(){ target.classList.remove('pane-out'); },20);
  },200);
}

function repeatLastSession(){
  var s = lastSummary;
  if(!s || !s.ids || !s.ids.length){
    startAgainFromResult();
    return;
  }
  var opts = {ids:s.ids};
  if(s.mode === 'marathon') opts.count = s.total;
  if(s.mode === 'topic') opts.topicId = s.topicId;
  startSession(s.mode,opts);
}

function updateRangeFill(value){
  var range = qs('#marathonRange');
  if(!range) return;
  var pct = ((value - 50) / 197) * 100;
  range.style.setProperty('--pct',pct + '%');
  range.setAttribute('aria-valuetext',pluralQuestions(value));
}

function syncMarathonUI(animate){
  var input = qs('#marathonInput');
  var range = qs('#marathonRange');
  var display = qs('#marathonDisplay');
  marathonCount = clamp(Math.round(marathonCount || 100),50,247);
  if(input) input.value = String(marathonCount);
  if(range) range.value = String(marathonCount);
  updateRangeFill(marathonCount);
  if(display){
    if(animate){
      animateNumber(display,marathonCount,{duration:420});
    }else{
      display.setAttribute('data-value',String(marathonCount));
      display.textContent = String(marathonCount);
    }
  }
}

function setMarathonCount(value,source){
  var n = Math.round(Number(value));
  if(!isFinite(n)) return;
  n = clamp(n,50,247);
  marathonCount = n;
  var input = qs('#marathonInput');
  var range = qs('#marathonRange');
  var display = qs('#marathonDisplay');
  if(range && source !== 'range') range.value = String(n);
  if(input && source !== 'number') input.value = String(n);
  if(range && source === 'range') range.value = String(n);
  updateRangeFill(n);
  if(display) animateNumber(display,n,{duration:380});
  state.settings.marathonCount = n;
}

function startMarathonFlow(){
  var input = qs('#marathonInput');
  var raw = input ? parseInt(input.value,10) : marathonCount;
  if(!isFinite(raw) || raw < 50 || raw > 247){
    showToast('Диапазон марафона: от 50 до 247 вопросов');
    if(input) input.value = String(marathonCount);
    return;
  }
  marathonCount = clamp(raw,50,247);
  state.settings.marathonCount = marathonCount;
  persist();
  var actualCount = Math.min(marathonCount, QUESTIONS.length);
  if(marathonCount > QUESTIONS.length){
    showToast('В базе доступно ' + QUESTIONS.length + ' вопросов — запущено ' + actualCount);
  }
  startSession('marathon',{count:actualCount});
}

function weightedPick(pool){
  if(!pool || !pool.length) return null;
  var best = null;
  var bestKey = -Infinity;
  for(var i = 0;i < pool.length;i++){
    var q = pool[i];
    var m = state.meta[q.id] || {};
    var seen = Math.max(0,Number(m.seenCount) || 0);
    /* Inverse cubic exposure: (seenCount + 1)^3 keeps unseen questions first. */
    var weight = 1 / Math.pow(seen + 1,3);
    weight *= 1 + (q.difficulty || 0) * 0.12;
    if(session.hardBoost[q.topicId] && q.difficulty >= 2) weight *= 4;
    if(session.easyPenalty[q.topicId] && q.difficulty <= 1) weight *= session.easyPenalty[q.topicId];
    /* Weighted reservoir sampling (Efraimidis-Spirakis): max exponential key wins. */
    var u = 1 - cryptoRand();
    if(u <= 0) u = 1e-9;
    var key = -Math.log(u) / weight;
    if(key > bestKey){
      bestKey = key;
      best = q;
    }
  }
  return best;
}

function prepareItem(q){
  var m = metaFor(q.id);
  var order = shuffleArray([0,1,2,3]);
  var options = order.map(function(i){ return q.options[i]; });
  var correctIndex = order.indexOf(q.correctIndex);
  if(m.seenCount > 0 && typeof m.lastCorrectIndex === 'number' && correctIndex === m.lastCorrectIndex){
    var choices = [0,1,2,3].filter(function(i){ return i !== correctIndex; });
    var swapIndex = choices[Math.floor(cryptoRand() * choices.length)];
    var tmp = options[swapIndex];
    options[swapIndex] = options[correctIndex];
    options[correctIndex] = tmp;
    correctIndex = swapIndex;
  }
  m.seenCount = (Number(m.seenCount) || 0) + 1;
  m.lastCorrectIndex = correctIndex;
  persist();
  return {
    q:q,
    options:options,
    correctIndex:correctIndex,
    shownAt:performance.now()
  };
}

function drawFromUnseenDeck(count, excludeIds){
  var allIds = QUESTIONS.map(function(q){ return q.id; });
  var excludeMap = Object.create(null);
  var srcExclude = Array.isArray(excludeIds) && excludeIds.length
    ? excludeIds
    : (Array.isArray(state.lastRunIds) ? state.lastRunIds : []);
  for(var e = 0; e < srcExclude.length; e++){
    if(byId[srcExclude[e]]) excludeMap[srcExclude[e]] = true;
  }

  if(!Array.isArray(state.unseenQueue) || !state.unseenQueue.length){
    state.unseenQueue = shuffleArray(allIds);
  }
  // Clean stale ids
  state.unseenQueue = state.unseenQueue.filter(function(id){ return !!byId[id]; });

  var picked = [];
  var pickedMap = Object.create(null);
  var deferredExcluded = [];

  // Pass 1: take unseen questions NOT in the previous run
  while(picked.length < count && state.unseenQueue.length){
    var nextId = state.unseenQueue.shift();
    if(!byId[nextId] || pickedMap[nextId]) continue;
    if(excludeMap[nextId]){
      deferredExcluded.push(nextId);
      continue;
    }
    picked.push(byId[nextId]);
    pickedMap[nextId] = true;
  }

  // Pass 2: if unseen pool ran out, refill with ALL questions NOT in previous run (and not already picked)
  if(picked.length < count){
    var freshPool = shuffleArray(allIds.filter(function(id){
      return !pickedMap[id] && !excludeMap[id];
    }));
    var restPool = shuffleArray(allIds.filter(function(id){
      return !pickedMap[id] && !!excludeMap[id];
    }));
    state.unseenQueue = freshPool.concat(restPool);
    deferredExcluded = [];
    while(picked.length < count && state.unseenQueue.length){
      var id2 = state.unseenQueue.shift();
      if(!byId[id2] || pickedMap[id2]) continue;
      if(excludeMap[id2]){
        deferredExcluded.push(id2);
        continue;
      }
      picked.push(byId[id2]);
      pickedMap[id2] = true;
    }
  }

  // Pass 3: only if requested count exceeds (bank - previousRun), fill remainder from excluded ids
  if(picked.length < count && deferredExcluded.length){
    deferredExcluded = shuffleArray(deferredExcluded);
    while(picked.length < count && deferredExcluded.length){
      var id3 = deferredExcluded.shift();
      if(byId[id3] && !pickedMap[id3]){
        picked.push(byId[id3]);
        pickedMap[id3] = true;
      }
    }
  }

  // Put any still-unused excluded ids back into the unseen queue
  if(deferredExcluded.length){
    state.unseenQueue = deferredExcluded.concat(state.unseenQueue);
  }

  state.lastRunIds = picked.map(function(q){ return q.id; });
  persist();
  return picked;
}

function startSession(mode,options){
  options = options || {};
  var returnScreen = appState.screen;
  var pool = QUESTIONS.slice();
  var total = 25;
  var title = 'Тест (25 вопросов)';
  var info = {mode:mode};

  var deckOrdered = false;
  if(mode === 'test'){
    total = Math.min(25,pool.length);
    if(!options.ids){
      pool = drawFromUnseenDeck(total, options.excludeIds);
      deckOrdered = true;
    }
    title = 'Тест · 25 вопросов';
    info = {mode:'test'};
  }else if(mode === 'marathon'){
    total = Math.min(clamp(Math.round(Number(options.count) || 100),50,247), QUESTIONS.length);
    if(!options.ids){
      pool = drawFromUnseenDeck(total, options.excludeIds);
      deckOrdered = true;
    }
    title = 'Марафон · ' + pluralQuestions(total);
    info = {mode:'marathon',count:total};
  }else if(mode === 'topic'){
    var topicId = Number(options.topicId) || 1;
    var topic = TOPIC_DEFS.filter(function(t){ return t.id === topicId; })[0];
    pool = topicQuestions(topicId);
    total = pool.length;
    title = topic ? topic.name : 'Тест по теме';
    info = {mode:'topic',topicId:topicId};
  }else if(mode === 'marked'){
    pool = state.marked.map(function(id){ return byId[id]; }).filter(Boolean);
    total = pool.length;
    title = 'Отмеченные вопросы';
    info = {mode:'marked'};
  }else if(mode === 'mistakes'){
    pool = [];
    total = 0;
    title = 'Работа над ошибками';
    info = {mode:'mistakes'};
  }

  var forcedIds = Array.isArray(options.ids) && options.ids.length ? options.ids.slice() : null;
  if(forcedIds){
    var forcedPool = forcedIds.map(function(id){ return byId[id]; }).filter(Boolean);
    if(forcedPool.length){
      pool = forcedPool;
      total = pool.length;
      info.ids = pool.map(function(q){ return q.id; });
      if(mode === 'mistakes'){
        title = 'Работа над ошибками · ' + pluralQuestions(total);
      }
    }
  }

  if(!pool.length || total <= 0){
    showToast('Нет доступных вопросов для этого режима');
    return;
  }

  session = {
    mode:mode,
    title:title,
    pool:pool.slice(),
    remaining:pool.slice(),
    total:Math.min(total,pool.length),
    ordered:!!forcedIds || deckOrdered,
    answers:[],
    current:null,
    correct:0,
    errors:0,
    streak:0,
    maxStreak:0,
    startTime:performance.now(),
    endTime:0,
    active:true,
    locked:false,
    inputLockUntil:0,
    advanceTimer:0,
    revealTimer:0,
    lastTickSec:30,
    lastRingAt:0,
    deadline:0,
    instant:!!options.instant,
    hardBoost:{},
    easyPenalty:{}
  };
  lastSessionInfo = info;
  lastSummary = null;
  appState.resultTab = 'summary';
  playSound('click');

  var timerText = qs('#timerText');
  if(timerText) timerText.textContent = '00:30';
  var timerEl = qs('#timer');
  if(timerEl){
    timerEl.classList.remove('is-warn','is-danger');
    timerEl.setAttribute('aria-label','Осталось 30 секунд');
  }
  var ring = qs('#timerRing');
  if(ring) ring.style.strokeDashoffset = '0';
  var feedback = qs('#quizFeedback');
  if(feedback){ feedback.textContent = 'Выберите один вариант ответа'; feedback.className = 'quiz-feedback'; }
  var streak = qs('#streak');
  if(streak) streak.classList.remove('on','bump');
  var counter = qs('#qCounter');
  if(counter) counter.textContent = '1 / ' + Math.min(total,pool.length);

  setScreen('quiz');
  appState.quizReturn = returnScreen;
  historyPush('quiz');

  if(options.instant){
    hideLoader();
    renderNext();
    return;
  }

  var token = ++appState.startToken;
  showLoader('Подбираем вопросы','Взвешенная выборка · ротация вариантов · без повторов');
  setTimeout(function(){
    if(token !== appState.startToken || !session || !session.active) return;
    hideLoader();
    renderNext();
  },LOADER_DELAY);
}

function renderNext(){
  if(!session || !session.active) return;
  if(session.answers.length >= session.total || !session.remaining.length){
    finishSession();
    return;
  }
  var q = session.ordered ? session.remaining[0] : weightedPick(session.remaining);
  if(!q){
    q = session.remaining[0];
  }
  var at = session.remaining.indexOf(q);
  if(at >= 0) session.remaining.splice(at,1);
  session.locked = false;
  session.current = prepareItem(q);
  renderQuestion();
}

function renderQuestion(){
  if(!session || !session.current) return;
  if(session.revealTimer){ clearTimeout(session.revealTimer); session.revealTimer = 0; }
  var item = session.current;
  var q = item.q;
  var counter = qs('#qCounter');
  var topic = qs('#qTopic');
  var diff = qs('#qDiff');
  var text = qs('#qText');
  var answers = qs('#answers');
  var feedback = qs('#quizFeedback');
  var letters = ['A','B','C','D'];
  if(counter) counter.textContent = (session.answers.length + 1) + ' / ' + session.total;
  if(topic) topic.textContent = topicName(q.topicId);
  if(diff) diff.textContent = DIFF_LABELS[q.difficulty] || DIFF_LABELS[0];
  if(text) text.textContent = q.text;
  if(feedback){ feedback.className = 'quiz-feedback'; feedback.textContent = 'Выберите один вариант ответа'; }
  if(answers){
    answers.classList.remove('locked');
    var html = '';
    item.options.forEach(function(option,index){
      html +=
        '<button class="answer" type="button" data-action="answer" data-index="' + index + '" style="--i:' + index + '">' +
          '<span class="answer-key" aria-hidden="true">' + letters[index] + '</span>' +
          '<span class="answer-text">' + escapeHTML(option) + '</span>' +
        '</button>';
    });
    answers.innerHTML = html;
  }
  renderMarkButton();
  renderStreak(false);
  item.shownAt = performance.now();
  session.deadline = item.shownAt + QUESTION_MS;
  session.lastTickSec = 30;
  session.lastRingAt = 0;

  var timerEl = qs('#timer');
  var timerText = qs('#timerText');
  var ring = qs('#timerRing');
  if(timerText) timerText.textContent = '00:30';
  if(timerEl){
    timerEl.classList.remove('is-warn','is-danger');
    timerEl.setAttribute('aria-label','Осталось 30 секунд');
  }
  if(ring) ring.style.strokeDashoffset = '0';

  var main = qs('#quizMain');
  if(main){
    main.classList.remove('q-enter');
    void main.offsetWidth;
    main.classList.add('q-enter');
  }
  session.inputLockUntil = performance.now() + 120;
}

function renderStreak(bump){
  var streak = qs('#streak');
  var count = qs('#streakCount');
  if(!streak || !count) return;
  var n = session ? session.streak : 0;
  var on = n >= 2;
  streak.classList.toggle('on',on);
  count.textContent = '×' + (on ? n : 2);
  streak.setAttribute('aria-label',on ? ('Серия правильных ответов: ' + n) : 'Серия правильных ответов ещё не набрана');
  if(on && bump){
    streak.classList.remove('bump');
    void streak.offsetWidth;
    streak.classList.add('bump');
  }
}

function applyHardBoost(q){
  if(!session) return;
  var adjacent = ADJACENT_TOPICS[q.topicId] || [q.topicId];
  for(var i = 0;i < adjacent.length;i++){
    session.hardBoost[adjacent[i]] = 4;
  }
}

function answerQuestion(index){
  if(!session || !session.active || session.locked || !session.current) return;
  if(index < 0 || index > 3) return;
  if(performance.now() < (session.inputLockUntil || 0)) return;
  var item = session.current;
  var q = item.q;
  var now = performance.now();
  var dt = Math.max(1,Math.round(now - item.shownAt));
  var isCorrect = index === item.correctIndex;
  var m = metaFor(q.id);
  var previousStreak = session.streak;
  session.locked = true;
  session.deadline = 0;
  var timerNow = qs('#timer');
  if(timerNow) timerNow.classList.remove('is-warn','is-danger');

  m.answeredCount = (Number(m.answeredCount) || 0) + 1;
  m.avgResponseTimeMs = m.answeredCount > 1
    ? Math.round((m.avgResponseTimeMs * (m.answeredCount - 1) + dt) / m.answeredCount)
    : dt;

  if(isCorrect){
    session.correct++;
    session.streak++;
    if(session.streak > session.maxStreak) session.maxStreak = session.streak;
    m.correctCount = (Number(m.correctCount) || 0) + 1;
    if(dt < 3000){
      var currentPenalty = session.easyPenalty[q.topicId] || 1;
      session.easyPenalty[q.topicId] = Math.min(currentPenalty,0.55);
    }
    if(dt > 8000){
      applyHardBoost(q);
    }
  }else{
    session.errors++;
    session.streak = 0;
    m.errorCount = (Number(m.errorCount) || 0) + 1;
    applyHardBoost(q);
  }

  session.answers.push({
    id:q.id,
    topicId:q.topicId,
    difficulty:q.difficulty,
    isCorrect:isCorrect,
    ms:dt,
    chosenIndex:index,
    correctIndex:item.correctIndex,
    options:item.options.slice()
  });
  persist();

  var answers = qsa('.answer',qs('#answers'));
  answers.forEach(function(btn){ btn.setAttribute('aria-disabled','true'); });
  var wrap = qs('#answers');
  if(wrap) wrap.classList.add('locked');
  if(isCorrect){
    if(answers[index]) answers[index].classList.add('correct');
  }else{
    if(answers[index]) answers[index].classList.add('wrong');
    if(answers[item.correctIndex]) answers[item.correctIndex].classList.add('correct','reveal');
  }

  var feedback = qs('#quizFeedback');
  if(feedback){
    if(isCorrect){
      feedback.className = 'quiz-feedback good';
      if(dt < 3000) feedback.textContent = 'Верно. Быстрый и уверенный ответ.';
      else if(dt > 8000){ feedback.className = 'quiz-feedback slow'; feedback.textContent = 'Верно, но дольше 8 секунд — сложные вопросы получат приоритет.'; }
      else feedback.textContent = 'Верно. Держите темп.';
    }else{
      feedback.className = 'quiz-feedback bad';
      feedback.textContent = 'Неверно. Запомните верный вариант.';
    }
  }
  renderStreak(session.streak >= 2 && session.streak > previousStreak);

  if(!isCorrect){
    playSound('error');
  }else if(session.streak >= 2){
    playSound('streak',session.streak);
  }else{
    playSound('correct');
  }

  session.advanceTimer = setTimeout(function(){
    session.advanceTimer = 0;
    if(!session || !session.active) return;
    renderNext();
  },isCorrect ? 950 : 1450);
}

function paintReveal(item,chosenIndex){
  var answers = qsa('.answer',qs('#answers'));
  answers.forEach(function(btn,i){
    if(i === item.correctIndex) btn.classList.add('correct','reveal');
    if(i === chosenIndex && chosenIndex !== item.correctIndex) btn.classList.add('wrong');
    btn.setAttribute('aria-disabled','true');
  });
  var wrap = qs('#answers');
  if(wrap) wrap.classList.add('locked');
}

function handleTimeout(){
  if(!session || !session.active || session.locked || !session.current) return;
  var item = session.current;
  var q = item.q;
  session.locked = true;
  session.deadline = 0;
  var timerEl = qs('#timer');
  if(timerEl) timerEl.classList.remove('is-warn','is-danger');

  var m = metaFor(q.id);
  m.answeredCount = (Number(m.answeredCount) || 0) + 1;
  m.avgResponseTimeMs = m.answeredCount > 1
    ? Math.round((m.avgResponseTimeMs * (m.answeredCount - 1) + QUESTION_MS) / m.answeredCount)
    : QUESTION_MS;
  m.errorCount = (Number(m.errorCount) || 0) + 1;

  session.errors++;
  session.streak = 0;
  session.answers.push({
    id:q.id,
    topicId:q.topicId,
    difficulty:q.difficulty,
    isCorrect:false,
    ms:QUESTION_MS,
    chosenIndex:-1,
    correctIndex:item.correctIndex,
    options:item.options.slice(),
    timedOut:true
  });
  persist();
  paintReveal(item,-1);

  var feedback = qs('#quizFeedback');
  if(feedback){
    feedback.className = 'quiz-feedback bad';
    feedback.textContent = 'Время вышло — ответ не выбран, вопрос засчитан как ошибка. Верный вариант подсвечен.';
  }
  renderStreak(false);
  applyHardBoost(q);
  playSound('error');

  session.advanceTimer = setTimeout(function(){
    session.advanceTimer = 0;
    if(!session || !session.active) return;
    renderNext();
  },1500);
}

function updateQuizTimer(now){
  if(!session || !session.active || appState.screen !== 'quiz' || !session.current) return;
  if(!session.deadline) return;
  var remain = Math.max(0,session.deadline - now);
  var secs = Math.ceil(remain / 1000);
  if(secs !== session.lastTickSec){
    session.lastTickSec = secs;
    var timerText = qs('#timerText');
    if(timerText) timerText.textContent = '00:' + pad2(Math.max(0,secs));
    var timer = qs('#timer');
    if(timer){
      timer.classList.toggle('is-warn',secs <= 10 && secs > 5);
      timer.classList.toggle('is-danger',secs <= 5);
      timer.setAttribute('aria-label','Осталось ' + secs + ' сек');
    }
  }
  var ring = qs('#timerRing');
  if(ring){
    ring.style.strokeDashoffset = (TIMER_CIRC * (1 - remain / QUESTION_MS)).toFixed(2);
  }
  if(remain <= 0) handleTimeout();
}

function rankFor(correct,total){
  var pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  var errors = total - correct;
  if(errors === 0) return {rank:'SS',pct:pct};
  if(errors === 1 && pct >= 70) return {rank:'S',pct:pct};
  if(pct >= 88) return {rank:'A',pct:pct};
  if(pct >= 76) return {rank:'B',pct:pct};
  if(pct >= 70) return {rank:'C',pct:pct};
  return {rank:'D',pct:pct};
}

function updateRecords(summary){
  var r;
  if(summary.mode === 'test'){
    var prevSeries = state.runSeries || 0;
    var series = summary.rank === 'SS' ? prevSeries + 1 : 0;
    state.runSeries = series;
    r = state.records.test;
    var better = !r.rank;
    if(!better){
      if(series > r.series) better = true;
      else if(series === r.series && summary.pct > r.pct) better = true;
      else if(series === r.series && summary.pct === r.pct && (r.timeMs <= 0 || summary.timeMs < r.timeMs)) better = true;
    }
    summary.recordImproved = !!better;
    if(better){
      state.records.test = {
        rank:summary.rank,
        pct:summary.pct,
        timeMs:Math.round(summary.timeMs),
        maxStreak:summary.maxStreak,
        series:series,
        correct:summary.correct,
        total:summary.total
      };
    }else{
      state.records.test.maxStreak = Math.max(state.records.test.maxStreak,summary.maxStreak);
    }
  }else if(summary.mode === 'marathon'){
    r = state.records.marathon;
    var improve = !r.rank;
    if(!improve){
      if(summary.pct > r.pct) improve = true;
      else if(summary.pct === r.pct && (r.timeMs <= 0 || summary.timeMs < r.timeMs)) improve = true;
      else if(summary.pct === r.pct && Math.abs(summary.timeMs - r.timeMs) < 1 && summary.maxStreak > r.maxStreak) improve = true;
    }
    summary.recordImproved = !!improve;
    if(improve){
      state.records.marathon = {
        rank:summary.rank,
        pct:summary.pct,
        timeMs:Math.round(summary.timeMs),
        maxStreak:summary.maxStreak,
        series:0,
        correct:summary.correct,
        total:summary.total
      };
    }else{
      state.records.marathon.maxStreak = Math.max(state.records.marathon.maxStreak,summary.maxStreak);
    }
  }
}

function buildVerdict(summary,answers){
  var byTopic = {};
  answers.forEach(function(a){
    if(!byTopic[a.topicId]) byTopic[a.topicId] = {attempts:0,correct:0,totalMs:0};
    byTopic[a.topicId].attempts++;
    byTopic[a.topicId].totalMs += a.ms;
    if(a.isCorrect) byTopic[a.topicId].correct++;
  });
  var entries = Object.keys(byTopic).map(function(key){
    var t = byTopic[key];
    return {
      id:Number(key),
      name:topicName(Number(key)),
      pct:Math.round((t.correct / t.attempts) * 100),
      attempts:t.attempts,
      avgMs:t.totalMs / t.attempts
    };
  });
  var weak = entries.filter(function(t){ return t.attempts >= 1 && t.pct < 65; }).sort(function(a,b){ return a.pct - b.pct; });
  var slow = entries.filter(function(t){ return t.avgMs > 8000; }).sort(function(a,b){ return b.avgMs - a.avgMs; });
  var text = '';

  if(summary.rank === 'SS'){
    text = 'Ни одной ошибки. Это не случайность: выбор был точным, а темп — управляемым.';
  }else if(summary.rank === 'S'){
    text = 'Одна ошибка на ' + summary.total + ' вопросов. До идеала — один ответ, но и этот результат уже сильный.';
  }else if(summary.rank === 'A'){
    text = 'Хороший уровень: материал держится, но ' + summary.errors + ' ошибок не дают назвать результат безупречным.';
  }else if(summary.rank === 'B'){
    text = 'Крепкая середина. База есть, но экзаменационная плотность пока не та: ошибки ещё слишком дороги.';
  }else if(summary.rank === 'C'){
    text = 'Порог 70% взят, но на грани. Один неудачный блок вопросов — и результат уходит в минус.';
  }else{
    text = 'Порог 70% не взят. Это не приговор, а диагностика: часть тем выучена фрагментами, без системы.';
  }

  if(weak.length){
    var names = weak.slice(0,3).map(function(t){ return t.name + ' (' + t.pct + '%)'; });
    text += ' Слабое звено: ' + names.join(', ') + '.';
  }else if(summary.errors === 1){
    text += ' Единственная ошибка не образовала слабую тему — это точечный промах, а не системный провал.';
  }else if(summary.rank !== 'SS'){
    text += ' Ошибки разбросаны по разным темам — значит, дело не в одном провале, а в стабильности.';
  }

  if(slow.length){
    var slowNames = slow.slice(0,2).map(function(t){ return t.name; });
    text += ' Дольше 8 секунд в среднем ушло на: ' + slowNames.join(', ') + '. Скорость здесь — тоже часть знания.';
  }

  if(summary.mode === 'marathon'){
    text += ' Дистанция: ' + summary.total + ' вопросов, макс. серия огоньков — ' + summary.maxStreak + '.';
  }else if(summary.mode === 'topic'){
    text += ' Раздел проверен целиком: ' + summary.total + ' вопросов.';
  }
  return text;
}

function finishSession(){
  if(!session || !session.active) return;
  session.active = false;
  appState.quotePending = true;
  if(session.advanceTimer){
    clearTimeout(session.advanceTimer);
    session.advanceTimer = 0;
  }
  if(session.revealTimer){
    clearTimeout(session.revealTimer);
    session.revealTimer = 0;
  }
  var elapsed = Math.max(1,performance.now() - session.startTime);
  session.endTime = performance.now();
  var total = session.total;
  var rankInfo = rankFor(session.correct,total);
  var summary = {
    mode:session.mode,
    title:session.title,
    rank:rankInfo.rank,
    pct:rankInfo.pct,
    correct:session.correct,
    errors:session.errors,
    total:total,
    timeMs:elapsed,
    maxStreak:session.maxStreak,
    date:new Date().toISOString()
  };
  summary.ids = session.answers.map(function(a){ return a.id; });
  summary.mistakes = session.answers.filter(function(a){ return !a.isCorrect; }).map(function(a){
    return {id:a.id,chosenIndex:a.chosenIndex,correctIndex:a.correctIndex,options:a.options,ms:a.ms,topicId:a.topicId,timedOut:!!a.timedOut};
  });
  if(session.mode === 'topic' && lastSessionInfo) summary.topicId = lastSessionInfo.topicId;
  if(session.mode === 'marathon'){
    summary.count = total;
    if(lastSessionInfo) summary.count = lastSessionInfo.count || total;
  }
  updateRecords(summary);
  summary.verdict = buildVerdict(summary,session.answers);
  state.history.unshift({
    date:summary.date,
    mode:summary.mode,
    title:summary.title,
    rank:summary.rank,
    pct:summary.pct,
    correct:summary.correct,
    total:summary.total,
    timeMs:summary.timeMs,
    maxStreak:summary.maxStreak
  });
  if(state.history.length > 40) state.history = state.history.slice(0,40);
  persist();
  lastSummary = summary;
  renderResults(summary);

  var rankSound = function(){
    if(summary.rank === 'SS' || summary.rank === 'S') playSound('rank');
  };

  var showFinalResults = function(){
    historyReplace('results');
    setScreen('results');
    rankSound();
    if(summary.rank === 'SS' || summary.rank === 'A' || summary.rank === 'D'){
      playRankAnimation(summary.rank, summary);
    }
  };

  if(session.instant){
    hideLoader();
    showFinalResults();
    return;
  }

  var token = ++appState.startToken;
  showLoader('Считаем результат','Ранг · серия · время · зоны роста');
  setTimeout(function(){
    if(token !== appState.startToken) return;
    if(appState.screen !== 'quiz') return;
    hideLoader();
    showFinalResults();
  },LOADER_DELAY);
}

function renderResults(summary){
  var mistakes = summary.mistakes || [];
  var tabCount = qs('#resultMistakesTabCount');
  if(tabCount) tabCount.textContent = String(mistakes.length);
  var mistakesBtn = qs('#resultMistakes');
  if(mistakesBtn){
    mistakesBtn.disabled = mistakes.length === 0;
    mistakesBtn.setAttribute('aria-disabled',mistakes.length ? 'false' : 'true');
  }
  renderMistakesPane(summary);
  setResultTab('summary',true);

  var rankEl = qs('#resultRank');
  var labelEl = qs('#resultRankLabel');
  var pctEl = qs('#resultPct');
  var fraction = qs('#resultFraction');
  var time = qs('#resultTime');
  var streak = qs('#resultStreak');
  var errors = qs('#resultErrors');
  var verdict = qs('#resultVerdict');
  var button = qs('#resultNew');
  var footnote = qs('#resultFootnote');
  if(rankEl){
    rankEl.className = 'rank-badge rank-' + summary.rank;
    rankEl.textContent = summary.rank;
  }
  if(labelEl) labelEl.textContent = RANK_LABELS[summary.rank] || '';
  if(pctEl){
    pctEl.setAttribute('data-value','0');
    pctEl.textContent = '0';
    animateNumber(pctEl,summary.pct,{duration:900});
  }
  if(fraction) fraction.textContent = summary.correct + ' из ' + summary.total + ' · ошибок: ' + summary.errors;
  if(time) time.textContent = formatLong(summary.timeMs);
  if(streak) streak.textContent = '🔥 × ' + summary.maxStreak;
  if(errors) errors.textContent = String(summary.errors);
  if(verdict) verdict.textContent = summary.verdict || '';
  if(button){
    var label = 'Новые тесты';
    if(summary.mode === 'marathon') label = 'Новый марафон';
    else if(summary.mode === 'topic') label = 'Ещё по теме';
    else if(summary.mode === 'marked') label = 'Ещё отмеченные';
    else if(summary.mode === 'mistakes') label = 'Новые тесты';
    button.innerHTML = '<span>' + label + '</span><span aria-hidden="true">→</span>';
  }
  if(footnote){
    if(summary.mode === 'test'){
      if(summary.recordImproved){
        footnote.textContent = summary.rank === 'SS'
          ? 'Серия SS продолжает расти, пока вы не вышли в меню.'
          : 'Рекорд обновлён по приоритету: серия → процент → время.';
      }else{
        footnote.textContent = 'Рекорд не обновлён: сохранённый результат сильнее по серии, проценту или времени.';
      }
    }else if(summary.mode === 'marathon'){
      footnote.textContent = summary.recordImproved
        ? 'Рекорд марафона обновлён: только улучшение имеет значение.'
        : 'Рекорд не обновлён: сохранённый результат сильнее по проценту или времени.';
    }else if(summary.mode === 'topic'){
      footnote.textContent = 'Процент знания раздела обновлён по фактическим ответам.';
    }else if(summary.mode === 'mistakes'){
      footnote.textContent = 'Разбор ошибок не влияет на рекорд — он существует, чтобы закрыть пробелы.';
    }else{
      footnote.textContent = 'Отмеченные вопросы остаются в банке, пока вы их не очистите.';
    }
  }
}

function startAgainFromResult(){
  var info = lastSessionInfo;
  if(!info){ navigate('menu'); return; }
  var prevIds = (lastSummary && Array.isArray(lastSummary.answers) && lastSummary.answers.length)
    ? lastSummary.answers.map(function(a){ return a.id; })
    : (state.lastRunIds || []);
  if(info.mode === 'test'){
    startSession('test',{excludeIds:prevIds});
    return;
  }
  if(info.mode === 'marathon'){
    startSession('marathon',{count:info.count || marathonCount, excludeIds:prevIds});
    return;
  }
  if(info.mode === 'topic'){
    startSession('topic',{topicId:info.topicId});
    return;
  }
  if(info.mode === 'marked'){
    if(!state.marked.length){
      showToast('Банк отмеченных пуст — добавьте вопросы во время теста');
      navigate('marked');
      return;
    }
    startSession('marked');
    return;
  }
  if(info.mode === 'mistakes'){
    startSession('test');
  }
}

function abortSession(){
  if(session){
    session.active = false;
    if(session.advanceTimer){
      clearTimeout(session.advanceTimer);
      session.advanceTimer = 0;
    }
    if(session.revealTimer){
      clearTimeout(session.revealTimer);
      session.revealTimer = 0;
    }
    session.current = null;
  }
  session = null;
  lastSummary = null;
  state.runSeries = 0;
  persist();
}

function requestExitQuiz(){
  if(!session || !session.active) return;
  playSound('click');
  openModal({
    title:'Выйти из теста?',
    html:'<p>Вы уверены? Текущий результат будет сброшен и не сохранен</p>',
    confirmText:'Выйти',
    cancelText:'Продолжить',
    danger:true,
    onConfirm:function(){
      abortSession();
      goHome();
      showToast('Тест прерван. Результат не сохранён.');
    }
  });
}

function handleClick(event){
  var el = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
  if(!el) return;
  var action = el.getAttribute('data-action');
  if(action === 'start-test'){
    startSession('test');
    return;
  }
  if(action === 'open-marathon'){
    playSound('click');
    syncMarathonUI(false);
    navigate('marathon');
    return;
  }
  if(action === 'open-topics'){
    playSound('click');
    navigate('topics');
    return;
  }
  if(action === 'open-marked'){
    playSound('click');
    navigate('marked');
    return;
  }
  if(action === 'history'){
    playSound('click');
    navigate('history');
    return;
  }
  if(action === 'record-tab'){
    var tab = el.getAttribute('data-tab');
    if(tab !== 'test' && tab !== 'marathon') return;
    if(tab === appState.recordTab) return;
    appState.recordTab = tab;
    qsa('.seg-btn').forEach(function(btn){
      var active = btn.getAttribute('data-tab') === tab;
      btn.classList.toggle('is-active',active);
      btn.setAttribute('aria-selected',active ? 'true' : 'false');
    });
    var panel = qs('#recordPanel');
    if(panel){
      panel.classList.remove('tab-in');
      panel.classList.add('tab-out');
      if(appState.recordTimer) clearTimeout(appState.recordTimer);
      appState.recordTimer = setTimeout(function(){
        appState.recordTimer = 0;
        renderRecords();
        panel.classList.remove('tab-out');
        panel.classList.add('tab-in');
        appState.recordTimer = setTimeout(function(){
          appState.recordTimer = 0;
          panel.classList.remove('tab-in');
        },460);
      },230);
    }else{
      renderRecords();
    }
    playSound('click');
    return;
  }
  if(action === 'back-menu'){
    playSound('click');
    goBack('menu');
    return;
  }
  if(action === 'back-topics'){
    playSound('click');
    goBack('topics');
    return;
  }
  if(action === 'topic-preview'){
    playSound('click');
    openTopic(Number(el.getAttribute('data-topic')));
    return;
  }
  if(action === 'start-topic'){
    startSession('topic',{topicId:appState.previewTopic});
    return;
  }
  if(action === 'start-marked'){
    if(!state.marked.length){
      showToast('Сначала отметьте хотя бы один вопрос');
      return;
    }
    startSession('marked');
    return;
  }
  if(action === 'clear-marked'){
    if(!state.marked.length) return;
    playSound('click');
    openModal({
      title:'Очистить отмеченные?',
      html:'<p>Список будет удалён без возможности восстановления. Сами вопросы и статистика ответов останутся в базе.</p>',
      confirmText:'Очистить',
      cancelText:'Отмена',
      danger:true,
      onConfirm:function(){
        state.marked = [];
        persist();
        renderMarked();
        showToast('Банк отмеченных очищен');
      }
    });
    return;
  }
  if(action === 'unmark'){
    var id = el.getAttribute('data-id');
    var idx = state.marked.indexOf(id);
    if(idx >= 0){
      state.marked.splice(idx,1);
      persist();
      renderMarked();
      updateMarkedBadge();
      showToast('Вопрос убран из отмеченных');
      playSound('click');
    }
    return;
  }
  if(action === 'start-marathon'){
    startMarathonFlow();
    return;
  }
  if(action === 'marathon-step'){
    var step = Number(el.getAttribute('data-step')) || 5;
    var input = qs('#marathonInput');
    var base = input ? parseInt(input.value,10) : marathonCount;
    if(!isFinite(base)) base = marathonCount;
    setMarathonCount(base + step,'step');
    state.settings.marathonCount = marathonCount;
    persist();
    return;
  }
  if(action === 'answer'){
    var index = Number(el.getAttribute('data-index'));
    answerQuestion(index);
    return;
  }
  if(action === 'toggle-mark'){
    toggleMarked();
    return;
  }
  if(action === 'exit-quiz'){
    requestExitQuiz();
    return;
  }
  if(action === 'result-new'){
    startAgainFromResult();
    return;
  }
  if(action === 'result-menu'){
    playSound('click');
    if(session && !session.active) session = null;
    goHome();
    return;
  }
  if(action === 'result-again'){
    playSound('click');
    repeatLastSession();
    return;
  }
  if(action === 'result-mistakes'){
    var mistakesNow = lastSummary && lastSummary.mistakes ? lastSummary.mistakes : [];
    if(!mistakesNow.length){
      showToast('Ошибок нет — работа над ошибками не нужна');
      return;
    }
    playSound('click');
    startSession('mistakes',{ids:mistakesNow.map(function(m){ return m.id; })});
    return;
  }
  if(action === 'result-tab'){
    var resultTab = el.getAttribute('data-tab');
    if(resultTab !== 'mistakes' && resultTab !== 'summary') return;
    playSound('click');
    setResultTab(resultTab,false);
    scrollToTop();
    return;
  }
  if(action === 'clear-history'){
    if(!state.history.length) return;
    playSound('click');
    openModal({
      title:'Очистить историю?',
      html:'<p>Весь архив сессий будет удалён без возможности восстановления. Рекорды и статистика вопросов останутся на месте.</p>',
      confirmText:'Очистить',
      cancelText:'Отмена',
      danger:true,
      onConfirm:function(){
        state.history = [];
        persist();
        renderHistory();
        showToast('История очищена');
      }
    });
    return;
  }
  if(action === 'modal-cancel'){
    closeModal(true);
    return;
  }
  if(action === 'modal-confirm'){
    confirmModal();
    return;
  }
}

function handleInput(event){
  var id = event.target && event.target.id;
  if(id === 'marathonRange'){
    setMarathonCount(Number(event.target.value),'range');
    return;
  }
  if(id === 'marathonInput'){
    var raw = event.target.value;
    if(raw === '') return;
    var n = Number(raw);
    if(isFinite(n) && n >= 50 && n <= 247){
      setMarathonCount(n,'number');
    }
  }
}

function handleChange(event){
  var id = event.target && event.target.id;
  if(id === 'marathonInput'){
    var n = parseInt(event.target.value,10);
    if(!isFinite(n) || n < 50 || n > 247){
      showToast('Диапазон марафона: от 50 до 247 вопросов');
      n = marathonCount;
    }
    setMarathonCount(n,'step');
    state.settings.marathonCount = marathonCount;
    persist();
    return;
  }
  if(id === 'marathonRange'){
    state.settings.marathonCount = marathonCount;
    persist();
  }
}

function handleKeydown(event){
  if(event.key === 'Escape'){
    if(appState.modalOpen){
      event.preventDefault();
      closeModal(true);
      return;
    }
    if(appState.screen === 'quiz' && session && session.active){
      event.preventDefault();
      requestExitQuiz();
      return;
    }
  }
  if(appState.modalOpen) return;
  if(appState.screen !== 'quiz' || !session || !session.active || session.locked) return;
  if(event.key === 'Enter' && event.target && event.target.id === 'marathonInput'){
    return;
  }
  var key = String(event.key || '').toLowerCase();
  var map = {a:0,b:1,c:2,d:3,'1':0,'2':1,'3':2,'4':3};
  if(Object.prototype.hasOwnProperty.call(map,key)){
    event.preventDefault();
    answerQuestion(map[key]);
  }
}

function bindEvents(){
  document.addEventListener('click',handleClick);
  document.addEventListener('input',handleInput);
  document.addEventListener('change',handleChange);
  document.addEventListener('keydown',handleKeydown);
}

function getDiagnostics(){
  var topicCounts = {};
  TOPIC_DEFS.forEach(function(t){
    topicCounts[t.id] = topicQuestions(t.id).length;
  });
  return {
    questions:QUESTIONS.length,
    topics:TOPIC_DEFS.length,
    topicCounts:topicCounts,
    screen:appState.screen,
    rafId:rafId,
    rafActive:rafId !== null,
    sessionActive:!!(session && session.active),
    sessionMode:session ? session.mode : null,
    sessionTotal:session ? session.total : 0,
    marked:state.marked.length,
    dpr:space ? space.dpr : 0,
    canvasWidth:space ? space.canvas.width : 0,
    canvasCssWidth:space ? space.w : 0,
    runSeries:state.runSeries,
    records:state.records,
    dataValid:QUESTIONS.every(function(q){
      return q && q.options && q.options.length === 4 && q.correctIndex >= 0 && q.correctIndex < 4;
    })
  };
}

function init(){
  initAccessGate();
  bindEvents();
  marathonCount = clamp(Math.round(Number(state.settings.marathonCount) || 100),50,247);
  state.runSeries = 0;
  persist();
  syncMarathonUI(false);
  initQuotes();
  initSpace();
  initHistory();
  navigate('menu',{fromHistory:true});

  window.PHYSIO = {
    version:'1.0.0',
    questions:QUESTIONS,
    topics:TOPIC_DEFS,
    rankFor:rankFor,
    topicStats:topicStats,
    prepare:prepareItem,
    start:startSession,
    go:navigate,
    diagnostics:getDiagnostics,
    get state(){ return state; },
    get session(){ return session; },
    get screen(){ return appState.screen; }
  };
}

if(document.readyState === 'loading'){
  document.addEventListener('DOMContentLoaded',init,{once:true});
}else{
  init();
}


/* === Isolated Rank Result Animation Module (SS / A / D) === */
var rfxState = { raf:0, timers:[], running:false };

function destroyRankAnimation(){
  rfxState.running = false;
  if(rfxState.raf){ cancelAnimationFrame(rfxState.raf); rfxState.raf = 0; }
  while(rfxState.timers.length){ clearTimeout(rfxState.timers.pop()); }
  var overlay = qs('#rankFxOverlay');
  if(!overlay) return;
  overlay.classList.remove('is-visible','phase-1','phase-2','phase-3','phase-4','can-close','is-shaking');
  overlay.classList.add('is-closing');
  var drips = qs('#rfxDripGroup');
  if(drips) drips.innerHTML = '';
  setTimeout(function(){
    overlay.hidden = true;
    overlay.classList.remove('is-closing');
  }, 420);
}

function playRankAnimation(rank, summary){
  var overlay = qs('#rankFxOverlay');
  var canvas = qs('#rfxCanvas');
  var ecgCanvas = qs('#rfxEcgCanvas');
  var dripGroup = qs('#rfxDripGroup');
  var continueBtn = qs('#rfxContinue');
  if(!overlay || !canvas || !ecgCanvas) return;

  destroyRankAnimation();
  rfxState.running = true;

  var copy = {
    SS: {
      kicker: 'АНАТОМИЧЕСКАЯ ТОЧНОСТЬ',
      sub: '0 ОШИБОК • ЭТАЛОННОЕ ЗНАНИЕ АНАТОМИИ',
      desc: 'Остеология и миология усвоены безупречно — можно смело на зачёт.'
    },
    A: {
      kicker: 'ТОЧНЫЙ ОРИЕНТИР',
      sub: 'ВЫСОКИЙ УРОВЕНЬ • БЛИЗКО К ЭТАЛОНУ',
      desc: 'База анатомии уверенная. Осталось дожать несколько терминов.'
    },
    D: {
      kicker: 'АНАТОМИЧЕСКИЙ ПРОВАЛ',
      sub: 'ТЕСТ НЕ ПРОЙДЕН • НУЖЕН ПОВТОР',
      desc: 'Слишком много пробелов по костям и мышцам. Срочно на пересдачу.'
    }
  }[rank];

  overlay.setAttribute('data-rank', rank);
  qs('#rfxKicker').textContent = copy.kicker;
  qs('#rfxRankLetter').textContent = rank;
  qs('#rfxSub').textContent = copy.sub;
  qs('#rfxDesc').textContent = copy.desc;

  overlay.hidden = false;
  void overlay.offsetWidth;
  overlay.classList.add('is-visible','phase-1');

  if(continueBtn){
    continueBtn.onclick = function(){ destroyRankAnimation(); };
  }

  var ctx = canvas.getContext('2d');
  var ecgCtx = ecgCanvas.getContext('2d');
  var dpr = Math.min(2, window.devicePixelRatio || 1);
  var w = Math.max(320, window.innerWidth), h = Math.max(480, window.innerHeight);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);

  var ew = Math.min(440, Math.round(w * 0.88)), eh = 56;
  ecgCanvas.width = Math.round(ew * dpr);
  ecgCanvas.height = Math.round(eh * dpr);
  ecgCtx.setTransform(dpr,0,0,dpr,0,0);

  var particles = [];
  var pCount = rank === 'SS' ? 105 : (rank === 'A' ? 60 : 90);
  for(var i = 0; i < pCount; i++){
    particles.push({
      x: cryptoRand() * w,
      y: cryptoRand() * h,
      vx: (cryptoRand() - 0.5) * (rank === 'A' ? 28 : 20),
      vy: rank === 'SS' ? -(18 + cryptoRand() * 44) : (rank === 'D' ? (16 + cryptoRand() * 42) : (cryptoRand() - 0.5) * 24),
      r: rank === 'SS' ? (1.2 + cryptoRand() * 3.2) : (1 + cryptoRand() * 2.4),
      alpha: 0.2 + cryptoRand() * 0.75,
      phase: cryptoRand() * Math.PI * 2
    });
  }

  var drips = [];
  if(rank === 'D' && dripGroup){
    dripGroup.innerHTML = '';
    for(var d = 0; d < 16; d++){
      var cx = (w * 0.05) + cryptoRand() * (w * 0.9);
      var r = 8 + cryptoRand() * 14;
      var circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', cx.toFixed(1));
      circle.setAttribute('cy', (-20 - cryptoRand() * 60).toFixed(1));
      circle.setAttribute('r', r.toFixed(1));
      circle.setAttribute('fill', cryptoRand() > 0.35 ? '#991b1b' : '#dc2626');
      dripGroup.appendChild(circle);
      drips.push({ el: circle, y: -20 - cryptoRand() * 60, speed: 24 + cryptoRand() * 55, delay: 0.9 + cryptoRand() * 1.4 });
    }
  }

  var start = performance.now();
  var last = start;

  rfxState.timers.push(setTimeout(function(){ if(rfxState.running) overlay.classList.add('phase-2'); }, 800));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('phase-3');
    if(rank === 'D') overlay.classList.add('is-shaking');
  }, 2400));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('can-close');
  }, 3500));
  rfxState.timers.push(setTimeout(function(){
    if(!rfxState.running) return;
    overlay.classList.add('phase-4');
  }, 4400));

  function pqrst(tNorm, isD, elapsed){
    if(isD && elapsed > 1.35) return 0;
    if(isD){
      return (Math.sin(tNorm * 42) * 0.45 + (cryptoRand() - 0.5) * 0.5) * 0.85;
    }
    var x = tNorm % 1;
    if(x > 0.12 && x < 0.22) return -0.18 * Math.sin(((x - 0.12) / 0.1) * Math.PI);
    if(x >= 0.28 && x < 0.32) return 0.18;
    if(x >= 0.32 && x < 0.37) return -0.95 * Math.sin(((x - 0.32) / 0.05) * Math.PI);
    if(x >= 0.37 && x < 0.42) return 0.26;
    if(x >= 0.54 && x < 0.7) return -0.28 * Math.sin(((x - 0.54) / 0.16) * Math.PI);
    return 0;
  }

  function tick(now){
    if(!rfxState.running) return;
    rfxState.raf = requestAnimationFrame(tick);
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var elapsed = (now - start) / 1000;

    ctx.clearRect(0,0,w,h);

    if(rank === 'SS' && elapsed > 0.6){
      var rayAlpha = Math.min(0.28, (elapsed - 0.6) * 0.14);
      ctx.save();
      ctx.translate(w / 2, h * 0.42);
      ctx.rotate(elapsed * 0.08);
      for(var r = 0; r < 12; r++){
        ctx.rotate(Math.PI / 6);
        var grad = ctx.createLinearGradient(0,0,0,Math.max(w,h) * 0.7);
        grad.addColorStop(0,'rgba(253,230,138,' + rayAlpha + ')');
        grad.addColorStop(1,'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(-18,0);ctx.lineTo(18,0);ctx.lineTo(90,Math.max(w,h) * 0.7);ctx.lineTo(-90,Math.max(w,h) * 0.7);
        ctx.closePath();ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.globalCompositeOperation = rank === 'SS' ? 'lighter' : (rank === 'A' ? 'screen' : 'source-over');
    for(var i = 0; i < particles.length; i++){
      var p = particles[i];
      p.x += p.vx * dt + Math.sin(elapsed * 1.4 + p.phase) * 8 * dt;
      p.y += p.vy * dt;
      if(p.y < -10) p.y = h + 10;
      if(p.y > h + 10) p.y = -10;
      if(p.x < -10) p.x = w + 10;
      if(p.x > w + 10) p.x = -10;

      var fadeIn = Math.min(1, elapsed / 0.9);
      ctx.globalAlpha = fadeIn * p.alpha * (0.65 + 0.35 * Math.sin(elapsed * 2 + p.phase));
      ctx.fillStyle = rank === 'SS' ? '#fbbf24' : (rank === 'A' ? '#38bdf8' : '#ef4444');
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if(rank === 'A'){
      ctx.strokeStyle = 'rgba(56,189,248,0.14)';
      ctx.lineWidth = 1;
      for(var a = 0; a < particles.length; a++){
        for(var b = a + 1; b < particles.length; b++){
          var dx = particles[a].x - particles[b].x;
          var dy = particles[a].y - particles[b].y;
          if(dx * dx + dy * dy < 9500){
            ctx.beginPath();
            ctx.moveTo(particles[a].x, particles[a].y);
            ctx.lineTo(particles[b].x, particles[b].y);
            ctx.stroke();
          }
        }
      }
    }
    ctx.restore();

    if(rank === 'D' && drips.length){
      for(var k = 0; k < drips.length; k++){
        var dr = drips[k];
        if(elapsed > dr.delay){
          dr.y += dr.speed * dt;
          if(dr.y > h + 40) dr.y = -30;
          dr.el.setAttribute('cy', dr.y.toFixed(1));
        }
      }
    }

    ecgCtx.clearRect(0,0,ew,eh);
    ecgCtx.strokeStyle = rank === 'SS' ? '#f59e0b' : (rank === 'A' ? '#38bdf8' : '#ef4444');
    ecgCtx.lineWidth = 2.2;
    ecgCtx.shadowColor = ecgCtx.strokeStyle;
    ecgCtx.shadowBlur = 10;
    ecgCtx.beginPath();
    var speed = rank === 'D' ? 1.8 : 0.9;
    for(var x = 0; x < ew; x += 2){
      var tNorm = (x / 130) - elapsed * speed;
      if(tNorm < 0) tNorm += 1000;
      var y = eh * 0.56 + pqrst(tNorm, rank === 'D', elapsed) * (eh * 0.42);
      if(x === 0) ecgCtx.moveTo(x, y);
      else ecgCtx.lineTo(x, y);
    }
    ecgCtx.stroke();
  }

  rfxState.raf = requestAnimationFrame(tick);
}




/* === Supabase One-Time Access Code Gate (Anatomy) === */
var SUPABASE_URL = 'https://raszgrzgcgenvcukhffg.supabase.co';
var SUPABASE_KEY = 'sb_publishable_qMe4Rnr98RPtSB3OAXPhoQ_DvT_QvgD';
var ACCESS_CODE_KEY = 'anatomy_access_code_v1';
var DEVICE_ID_KEY = 'anatomy_device_id_v1';
var REQUIRED_CODE_PREFIX = 'ANAT-';

function getDeviceId(){
  var id = null;
  try{ id = localStorage.getItem(DEVICE_ID_KEY); }catch(e){}
  if(!id){
    id = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : ('dev-' + Date.now() + '-' + Math.floor(cryptoRand() * 1e9));
    try{ localStorage.setItem(DEVICE_ID_KEY, id); }catch(e){}
  }
  return id;
}

function xhrPostJson(url, headers, payload){
  return new Promise(function(resolve, reject){
    var xhr = new XMLHttpRequest();
    xhr.open('POST', url, true);
    xhr.timeout = 12000;
    Object.keys(headers).forEach(function(k){ xhr.setRequestHeader(k, headers[k]); });
    xhr.onload = function(){
      if(xhr.status >= 200 && xhr.status < 300){
        try{ resolve(JSON.parse(xhr.responseText)); }
        catch(e){ reject(new Error('Invalid JSON')); }
      }else{
        resolve({ ok: false, error: 'Ошибка сервера проверки (' + xhr.status + ')' });
      }
    };
    xhr.onerror = function(){ reject(new Error('XHR network error')); };
    xhr.ontimeout = function(){ reject(new Error('Timeout')); };
    xhr.send(JSON.stringify(payload));
  });
}

async function verifyAccessWithSupabase(code){
  var cleanCode = String(code || '').trim().toUpperCase();
  if(cleanCode.indexOf(REQUIRED_CODE_PREFIX) !== 0){
    return { ok: false, error: 'Неверный код для раздела «Анатомия»' };
  }
  var url = SUPABASE_URL + '/rest/v1/rpc/activate_access_code';
  var headers = {
    'Content-Type': 'application/json',
    'apikey': SUPABASE_KEY
  };
  var payload = {
    p_code: cleanCode,
    p_device_id: getDeviceId()
  };
  try{
    var res = await fetch(url, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: headers,
      body: JSON.stringify(payload)
    });
    if(!res.ok){
      return { ok: false, error: 'Ошибка сервера проверки (' + res.status + ')' };
    }
    return await res.json();
  }catch(fetchErr){
    return await xhrPostJson(url, headers, payload);
  }
}

function initAccessGate(){
  var gate = qs('#authGate');
  var form = qs('#authForm');
  var input = qs('#authCodeInput');
  var errEl = qs('#authError');
  var btn = qs('#authSubmit');
  if(!gate || !form || !input) return;

  var savedCode = '';
  try{ savedCode = localStorage.getItem(ACCESS_CODE_KEY) || ''; }catch(e){}

  function lock(){
    document.body.classList.add('is-locked');
    gate.hidden = false;
    setTimeout(function(){ try{ input.focus(); }catch(e){} }, 80);
  }
  function unlock(){
    document.body.classList.remove('is-locked');
    gate.hidden = true;
  }

  if(savedCode){
    unlock();
    verifyAccessWithSupabase(savedCode).then(function(data){
      if(!data || !data.ok){
        try{ localStorage.removeItem(ACCESS_CODE_KEY); }catch(e){}
        lock();
        if(errEl) errEl.textContent = (data && data.error) || 'Доступ недействителен.';
      }
    }).catch(function(){});
  }else{
    lock();
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var code = input.value.trim().toUpperCase();
    if(!code){
      if(errEl) errEl.textContent = 'Введите код доступа';
      return;
    }
    if(errEl) errEl.textContent = '';
    if(btn) btn.disabled = true;
    var btnSpan = btn ? qs('span', btn) : null;
    if(btnSpan) btnSpan.textContent = 'Проверка кода...';

    verifyAccessWithSupabase(code).then(function(data){
      if(data && data.ok){
        try{ localStorage.setItem(ACCESS_CODE_KEY, code); }catch(err){}
        unlock();
        showToast('Доступ активирован!');
      }else{
        var card = qs('.auth-card', gate);
        if(card){ card.classList.remove('is-error'); void card.offsetWidth; card.classList.add('is-error'); }
        if(errEl) errEl.textContent = (data && data.error) || 'Код не найден или уже использован';
      }
    }).catch(function(err){
      var msg = (err && err.message) ? (' (' + err.message + ')') : '';
      if(errEl) errEl.textContent = 'Нет соединения с сервером проверки' + msg;
    }).finally(function(){
      if(btn) btn.disabled = false;
      if(btnSpan) btnSpan.textContent = 'Активировать доступ';
    });
  });
}

})();