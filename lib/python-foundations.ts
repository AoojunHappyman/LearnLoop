import type { Exercise } from './content'

// Each topic starts with three single-concept tasks, then three combined tasks.
type Spec = [string, string, string, string, string, string, [string, string][]]
const topics: Spec[][] = [
  [
    ['lookup', 'อ่านค่าตามคีย์', 'lookup(scores, name) คืนคะแนนของ name ถ้าไม่พบให้คืน 0', 'scores, name', 'return scores.get(name, 0)', 'ใช้ get พร้อมค่าเริ่มต้น', [["lookup({'Ann': 8}, 'Ann')", '8'], ["lookup({}, 'Bob')", '0']]],
    ['dict-total', 'รวมค่าใน Dictionary', 'total(prices) คืนผลรวมราคาทั้งหมด Dictionary ว่างคืน 0', 'prices', 'return sum(prices.values())', 'values() ให้ค่าทั้งหมด', [["total({'A': 10, 'B': 5})", '15'], ['total({})', '0']]],
    ['set-score', 'เพิ่มหรือแก้คะแนน', 'set_score(scores, name, score) คืน Dictionary ใหม่ที่เพิ่มหรือแก้คะแนนของ name โดยไม่แก้ต้นฉบับ', 'scores, name, score', 'result = scores.copy()\nresult[name] = score\nreturn result', 'คัดลอกด้วย copy() ก่อนกำหนดค่า', [["set_score({'A': 2}, 'A', 9)", "{'A': 9}"], ["set_score({}, 'B', 0)", "{'B': 0}"]]],
    ['word-count', 'นับคำแต่ละคำ', 'word_count(words) คืนจำนวนครั้งของแต่ละคำ โดยแยกตัวพิมพ์เล็กใหญ่ ลิสต์ว่างคืน {}', 'words', 'counts = {}\nfor word in words:\n    counts[word] = counts.get(word, 0) + 1\nreturn counts', 'สะสมจำนวนด้วย get(word, 0)', [["word_count(['a', 'b', 'a'])", "{'a': 2, 'b': 1}"], ['word_count([])', '{}'], ["word_count(['A', 'a'])", "{'A': 1, 'a': 1}"]]],
    ['passing-scores', 'กรองคะแนนผ่านเกณฑ์', 'passing(scores, minimum) คืน Dictionary เฉพาะคนที่คะแนนมากกว่าหรือเท่ากับ minimum', 'scores, minimum', 'return {name: score for name, score in scores.items() if score >= minimum}', 'วน items() แล้วตรวจขอบเขตคะแนน', [["passing({'A': 49, 'B': 50, 'C': 80}, 50)", "{'B': 50, 'C': 80}"], ['passing({}, 0)', '{}']]],
    ['group-rooms', 'จัดรายชื่อตามห้อง', 'group_rooms(rows) รับคู่ (ห้อง, ชื่อ) คืน Dictionary ที่มีห้องเป็นคีย์และลิสต์ชื่อเป็นค่า เก็บลำดับเดิมและไม่ตัดชื่อซ้ำ', 'rows', 'result = {}\nfor room, name in rows:\n    result.setdefault(room, []).append(name)\nreturn result', 'สร้างลิสต์เมื่อพบห้องครั้งแรก', [["group_rooms([('A','Ann'),('B','Bob'),('A','Cat')])", "{'A': ['Ann', 'Cat'], 'B': ['Bob']}"], ['group_rooms([])', '{}']]],
  ],
  [
    ['add-two', 'คืนผลบวก', 'add(a, b) คืนผลบวกของตัวเลขสองตัว ใช้ return ไม่ใช่ print', 'a, b', 'return a + b', 'return ส่งผลกลับให้ผู้เรียก', [['add(3, 4)', '7'], ['add(-3, 3)', '0']]],
    ['even-number', 'ตรวจจำนวนคู่', 'is_even(n) คืน True เมื่อจำนวนเต็ม n เป็นเลขคู่ มิฉะนั้นคืน False', 'n', 'return n % 2 == 0', 'ใช้เศษจากการหารด้วย 2', [['is_even(8)', 'True'], ['is_even(3)', 'False'], ['is_even(0)', 'True']]],
    ['default-fee', 'พารามิเตอร์เริ่มต้น', 'with_fee(price, fee=10) คืน price บวก fee หากไม่ส่ง fee ให้ใช้ 10', 'price, fee=10', 'return price + fee', 'กำหนดค่าเริ่มต้นในหัวฟังก์ชัน', [['with_fee(50)', '60'], ['with_fee(50, 0)', '50']]],
    ['sum-positive', 'รวมเฉพาะค่าบวก', 'sum_positive(nums) คืนผลรวมตัวเลขที่มากกว่า 0 ลิสต์ว่างคืน 0', 'nums', 'total = 0\nfor n in nums:\n    if n > 0:\n        total += n\nreturn total', 'สะสมค่าในลูปแล้ว return หลังลูปจบ', [['sum_positive([-2, 0, 3, 5])', '8'], ['sum_positive([])', '0'], ['sum_positive([-1])', '0']]],
    ['clamp-value', 'จำกัดค่าให้อยู่ในช่วง', 'clamp(value, low, high) คืน low ถ้าต่ำกว่าช่วง คืน high ถ้าสูงกว่าช่วง มิฉะนั้นคืน value กำหนด low <= high', 'value, low, high', 'if value < low:\n    return low\nif value > high:\n    return high\nreturn value', 'แยกสามกรณีด้วยเงื่อนไข', [['clamp(-2, 0, 10)', '0'], ['clamp(20, 0, 10)', '10'], ['clamp(5, 0, 10)', '5']]],
    ['score-summary', 'คืนหลายค่าจากฟังก์ชัน', 'summarize(nums) รับลิสต์ตัวเลข คืน tuple (ค่าต่ำสุด, ค่าสูงสุด, ผลรวม) ถ้าลิสต์ว่างให้คืน None', 'nums', 'if not nums:\n    return None\nreturn min(nums), max(nums), sum(nums)', 'ตรวจลิสต์ว่างก่อนเรียก min และ max', [['summarize([3, -1, 4])', '(-1, 4, 6)'], ['summarize([])', 'None'], ['summarize([5])', '(5, 5, 5)']]],
  ],
  [
    ['read-text', 'อ่านไฟล์ทั้งหมด', 'read_text(path) เปิดไฟล์ UTF-8 ตาม path และคืนข้อความทั้งหมดโดยคงตัวขึ้นบรรทัดใหม่ ไฟล์มีอยู่แล้ว', 'path', "with open(path, encoding='utf-8') as f:\n    return f.read()", 'ใช้ with open และ read()', [["read_text('sample.txt')", "'hello\\nworld\\n'"], ["read_text('empty.txt')", "''"]]],
    ['write-text', 'เขียนไฟล์ข้อความ', 'write_text(path, text) เขียน text ลงไฟล์ UTF-8 แบบเขียนทับ แล้วคืนจำนวนอักขระที่เขียน', 'path, text', "with open(path, 'w', encoding='utf-8') as f:\n    return f.write(text)", 'โหมด w เขียนทับเนื้อหาเดิม', [["write_text('sample.txt', 'ไทย')", '3'], ["write_text('empty.txt', '')", '0']]],
    ['first-line', 'อ่านบรรทัดแรก', 'first_line(f) รับไฟล์ข้อความที่เปิดแล้ว คืนบรรทัดแรกโดยตัดเฉพาะตัวจบบรรทัด \\r และ \\n ไฟล์ว่างคืนสตริงว่าง', 'f', "return f.readline().rstrip('\\r\\n')", 'ใช้ readline() ไม่ใช่ read()', [["first_line(StringIO('one\\ntwo'))", "'one'"], ["first_line(StringIO(''))", "''"], ["first_line(StringIO('  hi \\n'))", "'  hi '"]]],
    ['sum-lines', 'รวมตัวเลขในไฟล์', 'sum_lines(f) รับไฟล์ที่เปิดแล้ว แต่ละบรรทัดเป็นจำนวนเต็มหรือช่องว่าง ข้ามบรรทัดว่างและคืนผลรวม', 'f', 'total = 0\nfor line in f:\n    if line.strip():\n        total += int(line)\nreturn total', 'strip() ใช้ตรวจบรรทัดว่างก่อนแปลง int', [["sum_lines(StringIO('10\\n \\n-3\\n'))", '7'], ["sum_lines(StringIO(''))", '0']]],
    ['number-lines', 'ใส่เลขบรรทัด', 'number_lines(src, dst) รับไฟล์ต้นทางและปลายทางที่เปิดแล้ว เขียนทุกบรรทัดเป็น เลข:ข้อความ เริ่มเลข 1 คงช่องว่างในข้อความและลงท้ายแต่ละบรรทัดด้วย \\n คืนจำนวนบรรทัด', 'src, dst', "count = 0\nfor count, line in enumerate(src, 1):\n    text = line.rstrip('\\r\\n')\n    dst.write(str(count) + ':' + text + '\\n')\nreturn count", 'enumerate(src, 1) ช่วยนับบรรทัด', [["number_lines(StringIO('a\\nb'), target)", '2'], ["number_lines(StringIO(''), target)", '0']]],
    ['count-file-words', 'นับคำจากหลายบรรทัด', 'count_words(f) รับไฟล์ข้อความที่เปิดแล้ว คืนจำนวนคำรวม โดยแยกคำด้วยช่องว่างหรืออักขระ whitespace', 'f', 'return sum(len(line.split()) for line in f)', 'split() ที่ไม่ระบุตัวคั่นรองรับหลายช่องว่าง', [["count_words(StringIO('a b\\n\\nc\\td'))", '4'], ["count_words(StringIO('  \\n'))", '0']]],
  ],
  [
    ['array-add', 'บวกค่าทุกสมาชิก', 'add_bonus(values, bonus) ใช้ NumPy บวก bonus ให้สมาชิกทุกตัวของลิสต์หนึ่งมิติ คืนลิสต์', 'values, bonus', 'import numpy as np\nreturn (np.asarray(values) + bonus).tolist()', 'คำนวณกับอาร์เรย์ได้โดยตรง', [['add_bonus([1, 2, 3], 5)', '[6, 7, 8]'], ['add_bonus([], 2)', '[]']]],
    ['array-sum', 'ผลรวมอาร์เรย์', 'array_sum(values) ใช้ NumPy คืนผลรวมลิสต์ตัวเลขหนึ่งมิติ ลิสต์ว่างคืน 0', 'values', 'import numpy as np\nreturn np.asarray(values).sum().item()', 'ใช้ sum() ของอาร์เรย์', [['array_sum([2, -1, 4])', '5'], ['array_sum([])', '0.0']]],
    ['array-column', 'เลือกคอลัมน์', 'column(rows, index) ใช้ NumPy คืนคอลัมน์ index เป็นลิสต์ rows เป็นเมทริกซ์ไม่ว่างและ index อยู่ในขอบเขต', 'rows, index', 'import numpy as np\nreturn np.asarray(rows)[:, index].tolist()', 'เครื่องหมาย : เลือกทุกแถว', [['column([[1, 2], [3, 4]], 1)', '[2, 4]'], ['column([[7]], 0)', '[7]']]],
    ['array-row-total', 'รวมคะแนนรายแถว', 'row_totals(rows) ใช้ NumPy คืนผลรวมแต่ละแถวเป็นลิสต์ กำหนดเมทริกซ์ไม่ว่าง', 'rows', 'import numpy as np\nreturn np.asarray(rows).sum(axis=1).tolist()', 'axis=1 รวมภายในแถว', [['row_totals([[1, 2, 3], [4, 5, 6]])', '[6, 15]'], ['row_totals([[0, -2]])', '[-2]']]],
    ['array-range', 'กรองค่าในช่วง', 'in_range(values, low, high) ใช้ NumPy คืนค่าที่อยู่ในช่วง low ถึง high รวมขอบทั้งสอง เก็บลำดับเดิม', 'values, low, high', 'import numpy as np\na = np.asarray(values)\nreturn a[(a >= low) & (a <= high)].tolist()', 'ใส่วงเล็บแต่ละเงื่อนไขและเชื่อมด้วย &', [['in_range([0, 5, 10, 11], 5, 10)', '[5, 10]'], ['in_range([], 0, 1)', '[]']]],
    ['array-column-bonus', 'เพิ่มโบนัสรายวิชา', 'column_bonus(rows, bonuses) ใช้ NumPy เพิ่มโบนัสแต่ละคอลัมน์ด้วย broadcasting คืนลิสต์สองมิติ เมทริกซ์ไม่ว่างและจำนวนโบนัสเท่าจำนวนคอลัมน์', 'rows, bonuses', 'import numpy as np\nreturn (np.asarray(rows) + np.asarray(bonuses)).tolist()', 'อาร์เรย์โบนัสหนึ่งมิติจะใช้ซ้ำทุกแถว', [['column_bonus([[1, 2], [3, 4]], [10, 20])', '[[11, 22], [13, 24]]'], ['column_bonus([[5]], [0])', '[[5]]']]],
  ],
  [
    ['table-names', 'เลือกคอลัมน์ชื่อ', 'names(rows) ใช้ Pandas สร้างตารางจากคู่ (ชื่อ, คะแนน) คืนรายชื่อตามลำดับเดิม', 'rows', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['name', 'score'])\nreturn df['name'].tolist()", 'เลือกคอลัมน์ด้วยชื่อแล้วใช้ tolist()', [["names([('A', 5), ('B', 8)])", "['A', 'B']"], ['names([])', '[]']]],
    ['table-total', 'รวมคอลัมน์คะแนน', 'score_total(rows) ใช้ Pandas รวมคะแนนจากคู่ (ชื่อ, คะแนนตัวเลข) ลิสต์ว่างคืน 0', 'rows', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['name', 'score'])\nreturn df['score'].sum()", 'เลือก score แล้วใช้ sum()', [["score_total([('A', 5), ('B', 8)])", '13'], ['score_total([])', '0']]],
    ['table-head', 'อ่านแถวแรก', 'first_names(rows, n) ใช้ Pandas คืนชื่อจาก n แถวแรกตามลำดับเดิม n เป็นจำนวนเต็มไม่ติดลบ ถ้ามีแถวน้อยกว่า n ให้คืนทั้งหมด', 'rows, n', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['name', 'score'])\nreturn df.head(n)['name'].tolist()", 'head(n) เลือกแถวแรก', [["first_names([('A', 1), ('B', 2)], 1)", "['A']"], ["first_names([('A', 1)], 0)", '[]'], ['first_names([], 3)', '[]']]],
    ['table-passing', 'กรองผู้สอบผ่าน', 'pass_names(rows, minimum) ใช้ Pandas รับคู่ (ชื่อ, คะแนน) คืนชื่อที่คะแนน >= minimum ตามลำดับเดิม', 'rows, minimum', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['name', 'score'])\nreturn df.loc[df['score'] >= minimum, 'name'].tolist()", 'ใช้ loc กับเงื่อนไขคะแนน', [["pass_names([('A', 49), ('B', 50), ('C', 80)], 50)", "['B', 'C']"], ['pass_names([], 0)', '[]']]],
    ['table-fill-zero', 'เติมคะแนนที่หาย', 'fill_zero(rows) ใช้ Pandas รับคู่ (ชื่อ, คะแนนหรือ None) แทนคะแนนที่หายด้วย 0 คืนคะแนนเป็นลิสต์ทศนิยมตามลำดับเดิม', 'rows', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['name', 'score'])\nreturn df['score'].fillna(0).astype(float).tolist()", 'ใช้ fillna(0) แล้วแปลง float', [["fill_zero([('A', None), ('B', 5), ('C', 0)])", '[0.0, 5.0, 0.0]'], ['fill_zero([])', '[]']]],
    ['table-room-total', 'รวมคะแนนแยกห้อง', 'room_totals(rows) ใช้ Pandas รับคู่ (ห้อง, คะแนนตัวเลข) คืน Dictionary ผลรวมคะแนนแยกห้อง', 'rows', "import pandas as pd\ndf = pd.DataFrame(rows, columns=['room', 'score'])\nreturn df.groupby('room')['score'].sum().to_dict()", 'groupby แยกห้องก่อน sum', [["room_totals([('A', 2), ('B', 3), ('A', 4)])", "{'A': 6, 'B': 3}"], ['room_totals([])', '{}']]],
  ],
]

export const foundationExercises: Exercise[] = topics.flatMap((specs, topic) =>
  specs.map(([id, title, prompt, args, body, hint, cases], index) => {
    const signature = prompt.slice(0, prompt.indexOf('('))
    const setup = topic === 2
      ? "from io import StringIO\ntarget = StringIO()\nwith open('sample.txt', 'w', encoding='utf-8') as f:\n    f.write('hello\\nworld\\n')\nwith open('empty.txt', 'w', encoding='utf-8') as f:\n    pass\n"
      : ''
    return {
      id: 'itds120-' + id,
      courseId: 'itds120', module: topic + 1, title, type: 'CODING', engine: 'python-pattern',
      prompt: 'เขียนฟังก์ชัน ' + prompt,
      starter: `def ${signature}(${args}):\n    # เขียนคำตอบที่นี่\n    pass\n`,
      answer: `def ${signature}(${args}):\n${body.split('\n').map(line => '    ' + line).join('\n')}`,
      tests: cases.map(([call, output]) => {
        let input = setup + `result = ${call}\n`
        if (id === 'write-text') input += `with open(${call.includes("'sample.txt'") ? "'sample.txt'" : "'empty.txt'"}, encoding='utf-8') as f:\n    assert f.read() == ${call.includes("'sample.txt'") ? "'ไทย'" : "''"}\n`
        if (id === 'number-lines') input += `assert target.getvalue() == ${output === '2' ? "'1:a\\n2:b\\n'" : "''"}\n`
        if (id === 'set-score') input += "original = {'A': 2}\nupdated = set_score(original, 'A', 9)\nassert original == {'A': 2} and updated == {'A': 9}\n"
        // NumPy scalar repr differs across versions; use plain output for numbers.
        input += "print(repr(result) if isinstance(result, str) else result)"
        return { input, output }
      }),
      hint, xp: 50, difficulty: index < 3 ? 'ระดับง่าย' : 'ระดับกลาง',
    }
  }),
)
