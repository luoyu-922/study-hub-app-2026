window.HOMEWORK_DATA = {
  "week": 2,
  "date": "2026-12-14",
  "deadline": "2026-12-20 23:59",
  "assignments": [
    {
      "id": "A",
      "math": [
        {
          "id": "MATH-MVT-001",
          "kp": "MVT-02",
          "type": "choice",
          "difficulty": 2,
          "points": 8,
          "stem": "极限 lim(x→0) (e^x − 1 − x)/x² =（ ）。",
          "options": [
            "A. 0",
            "B. 1/2",
            "C. 1",
            "D. 2"
          ]
        },
        {
          "id": "MATH-DEF-001",
          "kp": "DEF-01",
          "type": "choice",
          "difficulty": 1,
          "points": 8,
          "stem": "设 f(x) 连续，则定积分 ∫_a^a f(x)dx 的值为（ ）。",
          "options": [
            "A. 0",
            "B. 1",
            "C. f(a)",
            "D. 2f(a)"
          ]
        },
        {
          "id": "MATH-DER-002",
          "kp": "DER-05",
          "type": "fill",
          "difficulty": 1,
          "points": 8,
          "stem": "设 y = x³，当 x 由 1 变到 1.01 时，函数的微分 dy = ______。",
          "options": []
        },
        {
          "id": "MATH-FUNC-001",
          "kp": "FUNC-01",
          "type": "choice",
          "difficulty": 1,
          "points": 8,
          "stem": "函数 f(x) = √(4 − x²) + 1/(x − 1) 的定义域为（ ）。",
          "options": [
            "A. [−2, 2]",
            "B. [−2, 1) ∪ (1, 2]",
            "C. (−2, 2)",
            "D. [−2, 1) ∪ (1, 2)"
          ]
        },
        {
          "id": "MATH-APP-001",
          "kp": "APP-04",
          "type": "fill",
          "difficulty": 2,
          "points": 8,
          "stem": "函数 f(x) = x³ − 3x 在闭区间 [−2, 2] 上的最大值为 ______。",
          "options": []
        }
      ],
      "c": {
        "id": "C-CTRL-005",
        "kp": "CTRL-01",
        "type": "code_write",
        "difficulty": 1,
        "points": 15,
        "stem": "编程题：输入一个整数 t（0 ≤ t ≤ 86399），表示从 0 点 0 分 0 秒开始经过的秒数，请把它换算成“时:分:秒”的形式输出。\n\n输入格式：一个整数 t。\n\n输出格式：共 8 个字符，形如 hh:mm:ss；时、分、秒都固定为两位，不足两位时前面补字符 0；最后换行。\n\n例如：输入 3725，输出 01:02:05（3725 秒 = 1 小时 2 分 5 秒）。"
      },
      "mathAnswers": [
        {
          "id": "MATH-MVT-001",
          "answer": "B",
          "solution": "当 x→0 时，分子 e^x − 1 − x→0，分母 x²→0，这是 0/0 型未定式，且分子、分母在 x = 0 附近可导。第一次用洛必达法则：原式 = lim(x→0) (e^x − 1)/(2x)，仍是 0/0 型；第二次用洛必达法则：原式 = lim(x→0) e^x/2 = 1/2。故选 B。"
        },
        {
          "id": "MATH-DEF-001",
          "answer": "A",
          "solution": "由定积分性质，上下限相同的积分为 0，即 ∫_a^a f(x)dx = 0。故选 A。"
        },
        {
          "id": "MATH-DER-002",
          "answer": "0.03",
          "solution": "自变量增量 dx = Δx = 1.01 − 1 = 0.01。因为 y′ = 3x²，所以 dy = y′(1)·dx = 3·1²·0.01 = 0.03。"
        },
        {
          "id": "MATH-FUNC-001",
          "answer": "B",
          "solution": "根号内要求 4 − x² ≥ 0，即 −2 ≤ x ≤ 2；分母要求 x − 1 ≠ 0，即 x ≠ 1。两个条件取交集，得定义域 [−2, 1) ∪ (1, 2]。故选 B。A 漏掉了 x ≠ 1；C 把 ±2 两个端点排除，但根号内可取等号；D 又丢掉了 x = 2。"
        },
        {
          "id": "MATH-APP-001",
          "answer": "2",
          "solution": "f′(x) = 3x² − 3 = 3(x − 1)(x + 1)，令 f′(x) = 0 得驻点 x = −1 与 x = 1。计算函数值：f(−2) = (−2)³ − 3·(−2) = −8 + 6 = −2；f(−1) = (−1)³ − 3·(−1) = −1 + 3 = 2；f(1) = 1³ − 3·1 = −2；f(2) = 2³ − 3·2 = 8 − 6 = 2。比较可得最大值为 2。"
        }
      ],
      "cAnswer": {
        "id": "C-CTRL-005",
        "answer": "#include <stdio.h>\nint main(void)\n{\n    int t, h, m, s;\n\n    scanf(\"%d\", &t);\n    h = t / 3600;\n    m = t % 3600 / 60;\n    s = t % 60;\n    printf(\"%02d:%02d:%02d\\n\", h, m, s);\n    return 0;\n}",
        "solution": "思路：1 小时 = 3600 秒，1 分 = 60 秒。所以小时数 h = t / 3600（整数除法）；剩下的秒数 t % 3600 中包含的整分钟数 m = t % 3600 / 60；秒数 s = t % 60。输出时每个数都用 %02d 控制为两位、不足两位前面补 0，用冒号分隔，最后换行。\n\n完整参考程序：\n```c\n#include <stdio.h>\nint main(void)\n{\n    int t, h, m, s;\n\n    scanf(\"%d\", &t);\n    h = t / 3600;\n    m = t % 3600 / 60;\n    s = t % 60;\n    printf(\"%02d:%02d:%02d\\n\", h, m, s);\n    return 0;\n}\n```\n\n例如输入 3725：h = 3725 / 3600 = 1，余 125 秒，m = 125 / 60 = 2，s = 3725 % 60 = 5，输出 01:02:05；输入 0 输出 00:00:00；输入 86399 输出 23:59:59。"
      }
    },
    {
      "id": "B",
      "math": [
        {
          "id": "MATH-DER-004",
          "kp": "DER-03",
          "type": "fill",
          "difficulty": 2,
          "points": 8,
          "stem": "设 y = x·e^(2x)，则 y″(0) = ______。",
          "options": []
        },
        {
          "id": "MATH-LIM-004",
          "kp": "LIM-01",
          "type": "fill",
          "difficulty": 2,
          "points": 8,
          "stem": "极限 lim(n→∞) (3n² + 2n − 1)/(2n² − n + 3) = ______。",
          "options": []
        },
        {
          "id": "MATH-LIM-001",
          "kp": "LIM-04",
          "type": "choice",
          "difficulty": 1,
          "points": 8,
          "stem": "极限 lim(x→0) sin(2x)/x 的值为（ ）。",
          "options": [
            "A. 1/2",
            "B. 1",
            "C. 2",
            "D. 不存在"
          ]
        },
        {
          "id": "MATH-CON-002",
          "kp": "CON-02",
          "type": "fill",
          "difficulty": 3,
          "points": 8,
          "stem": "设 f(x) 在 [0, 2] 上连续，且 f(0) = 0，f(1) = 3，f(2) = 0，则方程 f(x) = 1 在区间 (0, 2) 内实根的个数至少为 ______。",
          "options": []
        },
        {
          "id": "MATH-LIM-002",
          "kp": "LIM-05",
          "type": "fill",
          "difficulty": 1,
          "points": 8,
          "stem": "当 x→0 时，1 − cos x 与 a·x² 是等价无穷小，则常数 a = ______。",
          "options": []
        }
      ],
      "c": {
        "id": "C-CTRL-007",
        "kp": "CTRL-05",
        "type": "code_write",
        "difficulty": 2,
        "points": 15,
        "stem": "编程题：数据校验中的简单奇偶校验。\n\n输入格式：第一行一个整数 n（1 ≤ n ≤ 100）；第二行 n 个整数（每个在 0 ~ 255 之间）。\n\n请计算这 n 个数的按位异或和 s（初值为 0，依次与每个数做异或运算）。\n\n输出格式：\n- 第一行输出 s 的十进制值；\n- 第二行输出校验结果：若 s 等于 0 输出 CHECK_OK，否则输出 CHECK_FAIL；\n- 每行末尾换行。"
      },
      "mathAnswers": [
        {
          "id": "MATH-DER-004",
          "answer": "4",
          "solution": "先求一阶导数：y′ = (x)′·e^(2x) + x·(e^(2x))′ = e^(2x) + 2x·e^(2x) = e^(2x)(1 + 2x)。\n再求二阶导数：y″ = 2e^(2x)(1 + 2x) + e^(2x)·2 = e^(2x)(4 + 4x)。\n令 x = 0，得 y″(0) = e⁰·4 = 4。"
        },
        {
          "id": "MATH-LIM-004",
          "answer": "3/2",
          "solution": "分子分母同除以 n²：原式 = lim(n→∞) (3 + 2/n − 1/n²)/(2 − 1/n + 3/n²)。当 n→∞ 时，2/n、1/n²、1/n、3/n² 都趋于 0，所以极限 = 3/2。"
        },
        {
          "id": "MATH-LIM-001",
          "answer": "C",
          "solution": "由第一个重要极限 lim(t→0) sin t/t = 1，令 t = 2x，则 sin(2x)/x = 2·sin(2x)/(2x)。当 x→0 时 2x→0，所以 lim(x→0) sin(2x)/x = 2·lim(t→0) sin t/t = 2·1 = 2。故选 C。"
        },
        {
          "id": "MATH-CON-002",
          "answer": "2",
          "solution": "令 g(x) = f(x) − 1，则 g(x) 在 [0, 2] 上连续，且 g(0) = −1 < 0，g(1) = 2 > 0，g(2) = −1 < 0。由零点定理，g 在 (0, 1) 内至少有一个零点，在 (1, 2) 内也至少有一个零点，即方程 f(x) = 1 在 (0, 1) 与 (1, 2) 内各至少有一个实根。这两个区间不相交，所以实根个数至少为 2。"
        },
        {
          "id": "MATH-LIM-002",
          "answer": "1/2",
          "solution": "由 1 − cos x = 2sin²(x/2)，且当 x→0 时 sin(x/2) ~ x/2，得 1 − cos x ~ 2·(x/2)² = (1/2)x²。又 1 − cos x 与 a·x² 等价，故 a = 1/2。"
        }
      ],
      "cAnswer": {
        "id": "C-CTRL-007",
        "answer": "#include <stdio.h>\nint main(void)\n{\n    int n, i, x, s = 0;\n\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", &x);\n        s ^= x;\n    }\n    printf(\"%d\\n\", s);\n    if (s == 0)\n        printf(\"CHECK_OK\\n\");\n    else\n        printf(\"CHECK_FAIL\\n\");\n    return 0;\n}",
        "solution": "思路：用循环读入 n 个数，维护异或和 s（初值 0），每读入一个数 x 就执行 s = s ^ x。循环结束后先输出 s 的十进制值，再判断 s 是否为 0，分别输出 CHECK_OK 或 CHECK_FAIL。\n\n完整参考程序：\n```c\n#include <stdio.h>\nint main(void)\n{\n    int n, i, x, s = 0;\n\n    scanf(\"%d\", &n);\n    for (i = 0; i < n; i++)\n    {\n        scanf(\"%d\", &x);\n        s ^= x;\n    }\n    printf(\"%d\\n\", s);\n    if (s == 0)\n        printf(\"CHECK_OK\\n\");\n    else\n        printf(\"CHECK_FAIL\\n\");\n    return 0;\n}\n```\n\n例：输入 3 与 10 20 30，s = 10 ^ 20 ^ 30 = 0，输出 0 与 CHECK_OK；输入 2 与 5 6，s = 3，输出 3 与 CHECK_FAIL。"
      }
    },
    {
      "id": "C",
      "math": [
        {
          "id": "MATH-DEF-002",
          "kp": "DEF-02",
          "type": "fill",
          "difficulty": 1,
          "points": 8,
          "stem": "计算定积分 ∫_0^1 x² dx = ______。",
          "options": []
        },
        {
          "id": "MATH-INT-001",
          "kp": "INT-01",
          "type": "choice",
          "difficulty": 1,
          "points": 8,
          "stem": "若 F(x) 是 f(x) 的一个原函数，则下列等式正确的是（ ）。",
          "options": [
            "A. ∫f(x)dx = F(x)",
            "B. ∫f(x)dx = F(x) + C",
            "C. (∫f(x)dx)′ = f(x) + C",
            "D. ∫F(x)dx = f(x) + C"
          ]
        },
        {
          "id": "MATH-INT-002",
          "kp": "INT-02",
          "type": "fill",
          "difficulty": 1,
          "points": 8,
          "stem": "计算 ∫ 2x·e^(x²) dx = ______ + C。",
          "options": []
        },
        {
          "id": "MATH-CON-001",
          "kp": "CON-01",
          "type": "choice",
          "difficulty": 3,
          "points": 8,
          "stem": "设 f(x) = x/(1 − e^(1/x))（x ≠ 0），则 x = 0 是 f(x) 的（ ）。",
          "options": [
            "A. 可去间断点",
            "B. 跳跃间断点",
            "C. 无穷间断点",
            "D. 振荡间断点"
          ]
        },
        {
          "id": "MATH-DER-001",
          "kp": "DER-02",
          "type": "choice",
          "difficulty": 2,
          "points": 8,
          "stem": "设 y = ln(x + √(1 + x²))，则 y′ =（ ）。",
          "options": [
            "A. 1/(x + √(1 + x²))",
            "B. 1/√(1 + x²)",
            "C. x/√(1 + x²)",
            "D. 1 + x/√(1 + x²)"
          ]
        }
      ],
      "c": {
        "id": "C-CTRL-006",
        "kp": "CTRL-03",
        "type": "code_write",
        "difficulty": 3,
        "points": 15,
        "stem": "编程题：利用公式\n\nπ/4 = 1 − 1/3 + 1/5 − 1/7 + 1/9 − …\n\n计算 π 的近似值。要求从第 1 项开始逐项累加，当某一项的绝对值小于 10⁻⁶ 时停止（该项不累加），即只累加绝对值不小于 10⁻⁶ 的项。\n\n输入格式：无输入。\n\n输出格式：输出 π 的近似值，保留 6 位小数并换行。\n\n提示：可以用一个变量保存当前项的绝对值，另一个变量保存当前项的符号（+1 或 −1），分母每次增加 2。"
      },
      "mathAnswers": [
        {
          "id": "MATH-DEF-002",
          "answer": "1/3",
          "solution": "∫_0^1 x² dx = [x³/3]_0^1 = 1/3 − 0 = 1/3。"
        },
        {
          "id": "MATH-INT-001",
          "answer": "B",
          "solution": "由不定积分定义，∫f(x)dx = F(x) + C（C 为任意常数）。A 漏常数；C 对 ∫f(x)dx 求导应得 f(x)（无 C）；D 混淆被积函数。故选 B。"
        },
        {
          "id": "MATH-INT-002",
          "answer": "e^(x^2)",
          "solution": "令 u = x²，则 du = 2x dx，原式 = ∫e^u du = e^u + C = e^(x²) + C。"
        },
        {
          "id": "MATH-CON-001",
          "answer": "A",
          "solution": "分别求左右极限。当 x→0+ 时，1/x→+∞，e^(1/x)→+∞，从而 1 − e^(1/x)→−∞；又分子 x→0，故 f(x) = x/(1 − e^(1/x))→0。当 x→0− 时，1/x→−∞，e^(1/x)→0，从而 1 − e^(1/x)→1，故 f(x)→x/1→0。左右极限都存在且相等（都等于 0），所以 x = 0 是可去间断点（补充定义 f(0) = 0 后 f 在 x = 0 处连续）。故选 A。"
        },
        {
          "id": "MATH-DER-001",
          "answer": "B",
          "solution": "记 u = x + √(1 + x²)，则 u′ = 1 + (2x)/(2√(1 + x²)) = 1 + x/√(1 + x²) = (√(1 + x²) + x)/√(1 + x²)。由复合函数求导法则，y′ = (1/u)·u′ = [(√(1 + x²) + x)/√(1 + x²)]/(x + √(1 + x²)) = 1/√(1 + x²)。故选 B。"
        }
      ],
      "cAnswer": {
        "id": "C-CTRL-006",
        "answer": "#include <stdio.h>\nint main(void)\n{\n    double sum = 0.0;\n    double t = 1.0;\n    int n = 1;\n    int sign = 1;\n\n    while (t >= 1e-6)\n    {\n        sum += sign * t;\n        n += 2;\n        sign = -sign;\n        t = 1.0 / n;\n    }\n    printf(\"%.6f\\n\", 4 * sum);\n    return 0;\n}",
        "solution": "思路：π/4 的每一项分母是奇数 1, 3, 5, 7, …，符号正负交替。用 double 型变量 t 保存当前项的绝对值，int 型变量 n 保存当前项的分母，int 型变量 sign 保存当前项的符号，double 型变量 sum 保存累加和。初始 t = 1.0、n = 1、sign = 1。每轮循环先把 sign * t 累加到 sum，然后分母 n 加 2、sign 取反，再把 t 更新为 1.0 / n；当某一项绝对值 t < 10⁻⁶ 时循环结束，由于循环条件写在前面，这一项不会被累加。最后 π 的近似值为 4 * sum，用 %.6f 输出并换行。\n\n完整参考程序：\n```c\n#include <stdio.h>\nint main(void)\n{\n    double sum = 0.0;\n    double t = 1.0;\n    int n = 1;\n    int sign = 1;\n\n    while (t >= 1e-6)\n    {\n        sum += sign * t;\n        n += 2;\n        sign = -sign;\n        t = 1.0 / n;\n    }\n    printf(\"%.6f\\n\", 4 * sum);\n    return 0;\n}\n```\n\n程序输出 π 的近似值，约为 3.14159（保留 6 位小数）。"
      }
    }
  ]
};
