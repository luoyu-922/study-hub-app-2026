window.COMPUTER_DATA = {
  "questions": [
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "计算机的中央处理器（CPU）主要由哪两部分组成？",
      "options": [
        "运算器和存储器",
        "运算器和控制器",
        "控制器和输入设备",
        "存储器和输出设备"
      ],
      "answer": "B",
      "explain": "CPU由运算器（ALU）和控制器（CU）组成，是计算机的运算和控制核心。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "1 KB 等于多少字节？",
      "options": [
        "1000 B",
        "512 B",
        "1024 B",
        "2048 B"
      ],
      "answer": "C",
      "explain": "计算机中按二进制换算：1 KB = 1024 B。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "二进制数 1011 转换为十进制数是多少？",
      "options": [
        "9",
        "11",
        "13",
        "15"
      ],
      "answer": "B",
      "explain": "1×2³+0×2²+1×2¹+1×2⁰=8+0+2+1=11。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "十进制数 37 转换为二进制数是多少？",
      "options": [
        "100011",
        "100101",
        "101001",
        "110101"
      ],
      "answer": "B",
      "explain": "37=32+4+1=100101₂。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "十六进制数 2A 转换为十进制数是多少？",
      "options": [
        "32",
        "42",
        "52",
        "62"
      ],
      "answer": "B",
      "explain": "2×16+10=42。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "下列存储器中，断电后数据会丢失的是？",
      "options": [
        "RAM",
        "ROM",
        "硬盘",
        "U盘"
      ],
      "answer": "A",
      "explain": "RAM是易失性存储器，断电后内容丢失；ROM、硬盘、U盘可长期保存。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "标准 ASCII 码用 7 位二进制编码，最多可表示多少个字符？",
      "options": [
        "64",
        "128",
        "256",
        "512"
      ],
      "answer": "B",
      "explain": "2⁷=128 个字符。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "下列设备中，属于输入设备的是？",
      "options": [
        "键盘",
        "显示器",
        "打印机",
        "音箱"
      ],
      "answer": "A",
      "explain": "键盘用于向计算机输入信息；显示器、打印机、音箱属于输出设备。"
    },
    {
      "type": "single",
      "chapter": "第1章 计算机基础",
      "stem": "下列软件中，属于系统软件的是？",
      "options": [
        "Windows",
        "WPS文字",
        "微信",
        "浏览器"
      ],
      "answer": "A",
      "explain": "Windows是操作系统，属于系统软件；WPS、微信、浏览器属于应用软件。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "1 个字节（Byte）由 8 个二进制位（bit）组成。",
      "answer": true,
      "explain": "1 Byte = 8 bit，这是计算机存储的基本换算关系。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "ROM 中的数据在断电后会全部丢失。",
      "answer": false,
      "explain": "ROM是只读存储器，断电后数据通常不会丢失；RAM才是易失性存储器。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "计算机内部通常采用二进制表示和处理数据。",
      "answer": true,
      "explain": "计算机内部以二进制形式存储和处理数据，因为二进制易于用电路的高低电平表示。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "用高级语言编写的源程序可以不经过编译或解释，直接被计算机执行。",
      "answer": false,
      "explain": "高级语言源程序需要经过编译或解释转换为机器语言，才能被计算机执行。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "操作系统属于应用软件。",
      "answer": false,
      "explain": "操作系统是最基本的系统软件，不是应用软件。"
    },
    {
      "type": "judge",
      "chapter": "第1章 计算机基础",
      "stem": "显示器属于计算机的输出设备。",
      "answer": true,
      "explain": "显示器把计算机处理结果以图像形式输出，属于输出设备。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "在 WPS 表格/Excel 中，输入公式时必须以什么符号开头？",
      "options": [
        "+",
        "=",
        "#",
        "@"
      ],
      "answer": "B",
      "explain": "公式必须以等号“=”开头，例如 =SUM(A1:A5)。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "单元格引用 $A$1 属于哪种引用？",
      "options": [
        "相对引用",
        "混合引用",
        "绝对引用",
        "三维引用"
      ],
      "answer": "C",
      "explain": "列标和行号前都有 $，复制公式时行列都不变，属于绝对引用。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "公式 =SUM(A1:A5) 的功能是？",
      "options": [
        "求 A1:A5 的平均值",
        "求 A1:A5 的和",
        "统计 A1:A5 的个数",
        "求 A1:A5 的最大值"
      ],
      "answer": "B",
      "explain": "SUM 是求和函数。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "函数 IF(条件, 值1, 值2) 的作用是？",
      "options": [
        "条件成立返回值1，否则返回值2",
        "求和",
        "排序",
        "筛选"
      ],
      "answer": "A",
      "explain": "IF 是条件判断函数：条件为真返回值1，为假返回值2。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "要统计某区域中满足指定条件的单元格个数，应使用哪个函数？",
      "options": [
        "SUM",
        "COUNTIF",
        "AVERAGE",
        "MAX"
      ],
      "answer": "B",
      "explain": "COUNTIF 用于按条件计数；SUMIF 是按条件求和。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "函数 RANK 的主要作用是？",
      "options": [
        "求和",
        "求平均",
        "求某个数值在一组数据中的排名",
        "查找匹配值"
      ],
      "answer": "C",
      "explain": "RANK 返回某数值在指定数据区域中的排名。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "要对大量数据按地区、产品进行交叉汇总，最适合使用？",
      "options": [
        "数据透视表",
        "查找替换",
        "拼写检查",
        "页面设置"
      ],
      "answer": "A",
      "explain": "数据透视表可快速按行、列字段对数据进行分类汇总。"
    },
    {
      "type": "single",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "要表示各类销售额占总销售额的比例，最适合使用哪种图表？",
      "options": [
        "饼图",
        "折线图",
        "散点图",
        "雷达图"
      ],
      "answer": "A",
      "explain": "饼图适合展示各部分占整体的比例。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "对工作表排序会改变数据行的原有顺序。",
      "answer": true,
      "explain": "排序会按指定关键字重新排列数据行。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "使用筛选会永久删除不满足条件的数据。",
      "answer": false,
      "explain": "筛选只是暂时隐藏不满足条件的行，不会删除数据。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "一个工作簿可以包含多个工作表。",
      "answer": true,
      "explain": "工作簿是文件，工作表是其中的页，一个工作簿可含多张工作表。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "单元格引用 A1 是相对引用。",
      "answer": true,
      "explain": "A1 没有 $，复制公式时行列会相对变化，是相对引用。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "数据透视表不能对数据进行汇总。",
      "answer": false,
      "explain": "数据透视表的核心功能就是分类汇总和交叉分析。"
    },
    {
      "type": "judge",
      "chapter": "第3章 Office/WPS 表格",
      "stem": "图表创建后，其数据源不能再修改。",
      "answer": false,
      "explain": "图表数据源可以重新选择或编辑。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "OSI 参考模型将网络通信划分为几层？",
      "options": [
        "4 层",
        "5 层",
        "7 层",
        "8 层"
      ],
      "answer": "C",
      "explain": "OSI 参考模型分为物理层、数据链路层、网络层、传输层、会话层、表示层、应用层，共7层。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "IPv4 地址由多少位二进制数组成？",
      "options": [
        "32 位",
        "48 位",
        "64 位",
        "128 位"
      ],
      "answer": "A",
      "explain": "IPv4 地址为32位，通常写成点分十进制，如 192.168.1.1。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "IPv6 地址由多少位二进制数组成？",
      "options": [
        "32 位",
        "64 位",
        "128 位",
        "256 位"
      ],
      "answer": "C",
      "explain": "IPv6 使用128位地址，解决IPv4地址不足问题。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "DNS 的主要作用是？",
      "options": [
        "把IP地址转换为MAC地址",
        "把域名解析为IP地址",
        "加密网络数据",
        "分配IP地址"
      ],
      "answer": "B",
      "explain": "DNS是域名系统，负责域名与IP地址之间的解析。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "HTTP 协议工作在 TCP/IP 模型的哪一层？",
      "options": [
        "应用层",
        "传输层",
        "网络层",
        "网络接口层"
      ],
      "answer": "A",
      "explain": "HTTP、FTP、SMTP等都属于应用层协议。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "下列网络类型中，覆盖范围通常最小的是？",
      "options": [
        "局域网",
        "城域网",
        "广域网",
        "互联网"
      ],
      "answer": "A",
      "explain": "局域网（LAN）覆盖范围最小，通常局限于一个房间、楼宇或校园。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "星型拓扑结构的中心节点一旦故障，最可能的结果是？",
      "options": [
        "只有一条线路受影响",
        "整个网络可能无法正常工作",
        "网络速度变快",
        "自动改为环型"
      ],
      "answer": "B",
      "explain": "星型拓扑依赖中心节点，中心节点故障会导致全网通信中断。"
    },
    {
      "type": "single",
      "chapter": "第4章 计算机网络",
      "stem": "下列 IP 地址中，属于私有地址的是？",
      "options": [
        "8.8.8.8",
        "114.114.114.114",
        "192.168.1.10",
        "202.96.128.86"
      ],
      "answer": "C",
      "explain": "192.168.0.0/16、10.0.0.0/8、172.16.0.0/12 属于私有地址。"
    },
    {
      "type": "judge",
      "chapter": "第4章 计算机网络",
      "stem": "在同一网络中，每台主机的 IP 地址必须唯一。",
      "answer": true,
      "explain": "IP地址用于标识网络中的主机，同一网络内不能重复。"
    },
    {
      "type": "judge",
      "chapter": "第4章 计算机网络",
      "stem": "MAC 地址通常由 48 位二进制数组成。",
      "answer": true,
      "explain": "MAC地址是网卡的物理地址，通常为48位（6字节）。"
    },
    {
      "type": "judge",
      "chapter": "第4章 计算机网络",
      "stem": "TCP/IP 模型包括应用层、传输层、网络层和网络接口层。",
      "answer": true,
      "explain": "TCP/IP 四层模型：应用层、传输层、网络层、网络接口层。"
    },
    {
      "type": "judge",
      "chapter": "第4章 计算机网络",
      "stem": "DNS 只能把 IP 地址转换为域名，不能把域名转换为 IP 地址。",
      "answer": false,
      "explain": "DNS支持双向解析，既可由域名查IP，也可由IP反查域名。"
    },
    {
      "type": "judge",
      "chapter": "第4章 计算机网络",
      "stem": "127.0.0.1 是本地环回地址。",
      "answer": true,
      "explain": "127.0.0.1 表示本机环回地址，常用于测试本机网络服务。"
    },
    {
      "type": "single",
      "chapter": "5.4 计算机病毒",
      "stem": "计算机病毒最本质的特征是？",
      "options": [
        "具有传染性",
        "一定是图形程序",
        "只能通过光盘传播",
        "只会删除文件"
      ],
      "answer": "A",
      "explain": "计算机病毒具有传染性、潜伏性、破坏性等特征，传染性是其重要本质特征。"
    },
    {
      "type": "single",
      "chapter": "5.4 计算机病毒",
      "stem": "下列做法中，最有助于防范计算机病毒的是？",
      "options": [
        "关闭所有杀毒软件",
        "随意打开陌生邮件附件",
        "及时更新杀毒软件并定期备份",
        "把文件都放在桌面上"
      ],
      "answer": "C",
      "explain": "及时更新病毒库、定期备份、谨慎打开附件是有效的防范措施。"
    },
    {
      "type": "single",
      "chapter": "5.4 计算机病毒",
      "stem": "计算机病毒本质上是什么？",
      "options": [
        "一段具有破坏性或传染性的程序代码",
        "一种硬件故障",
        "一种网络协议",
        "一种操作系统"
      ],
      "answer": "A",
      "explain": "计算机病毒是人为编制、能自我复制或传播的程序代码。"
    },
    {
      "type": "judge",
      "chapter": "5.4 计算机病毒",
      "stem": "U 盘等移动存储设备可能成为计算机病毒的传播途径。",
      "answer": true,
      "explain": "移动存储设备是病毒传播的常见途径之一，使用前应查杀。"
    },
    {
      "type": "judge",
      "chapter": "5.4 计算机病毒",
      "stem": "所有计算机病毒都会在感染后立即破坏全部数据。",
      "answer": false,
      "explain": "病毒具有潜伏性，不一定立即发作，破坏程度也各不相同。"
    },
    {
      "type": "single",
      "chapter": "人工智能通识",
      "stem": "人工智能作为一门学科，通常以哪次会议的召开作为诞生标志？",
      "options": [
        "1956 年达特茅斯会议",
        "1969 年阿帕网建立",
        "1997 年深蓝战胜卡斯帕罗夫",
        "2016 年 AlphaGo 战胜李世石"
      ],
      "answer": "A",
      "explain": "1956年达特茅斯夏季研讨会首次提出“人工智能”一词，被视为AI诞生的标志。"
    },
    {
      "type": "single",
      "chapter": "人工智能通识",
      "stem": "大语言模型（LLM）生成文本时的核心训练/推理方式通常被概括为？",
      "options": [
        "下一个 token 预测",
        "随机数生成",
        "图像压缩",
        "数据库排序"
      ],
      "answer": "A",
      "explain": "大语言模型以自回归方式预测下一个 token，逐步生成文本。"
    },
    {
      "type": "judge",
      "chapter": "人工智能通识",
      "stem": "人工智能系统可能产生偏见或“幻觉”，因此需要人工核查和治理。",
      "answer": true,
      "explain": "AI可能继承训练数据偏见，生成式模型还可能编造事实，需要核查、评估和治理。"
    }
  ],
  "tasks": [
    {
      "id": "WPS-01",
      "title": "成绩表处理",
      "file": "wps-task1.xlsx",
      "answer": "wps-task1-answer.xlsx",
      "requirements": [
        "用 SUM 计算总分（F列），用 AVERAGE 计算平均分（G列），平均分保留 1 位小数。",
        "用 IF 计算等级（H列）：总分 ≥270 优秀，≥240 良好，≥210 及格，其余不及格。",
        "按总分从高到低排序整个数据区域。",
        "对平均分低于 60 的单元格设置红色/浅红填充的条件格式。",
        "筛选出总分 ≥240 的记录，并观察结果。",
        "在表格下方完成统计：平均总分、最高总分、及格人数、优秀人数。",
        "根据三科平均分创建柱状图，图表标题自拟。"
      ],
      "checkpoints": [
        "总分、平均分列全部有公式结果，且平均分只保留1位小数",
        "等级列的四档判断正确，边界值 270/240/210 处理正确",
        "排序后总分降序，行数据随整行移动",
        "平均分<60 的单元格有红色系填充",
        "筛选后只显示总分≥240 的行",
        "统计区四个指标数值正确",
        "柱状图包含语文、数学、英语三科平均分"
      ]
    },
    {
      "id": "WPS-02",
      "title": "销售数据统计",
      "file": "wps-task2.xlsx",
      "answer": "wps-task2-answer.xlsx",
      "requirements": [
        "用公式计算金额（F列）= 销量 × 单价，并填充全部数据行。",
        "按金额从高到低排序。",
        "用 SUMIF/数据透视表统计北京、上海、广州三个地区的销售额。",
        "统计记录总数，并筛选金额大于 2000 的记录。",
        "用数据透视表按“地区”和“产品”汇总销售额。",
        "根据地区销售额创建柱状图或饼图。"
      ],
      "checkpoints": [
        "金额列全部由公式计算，结果正确",
        "排序按金额降序，数据行完整",
        "三个地区销售额合计等于总销售额",
        "筛选条件正确，金额>2000 的记录数量正确",
        "数据透视表行字段为地区、列字段为产品、值为销售额",
        "图表能正确反映地区销售额对比"
      ]
    }
  ]
};
