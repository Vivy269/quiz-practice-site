/* 内置题库：《计算机网络练习题库》 */
window.QUIZ_PRESETS = window.QUIZ_PRESETS || {};
window.QUIZ_PRESETS['network'] = {
  name: '《计算机网络练习题库》',
  version: 2,
  description: '单选题 96 道 + 填空题 24 道 + 判断题 24 道',
  questions: [
    {
        "type":  "choice",
        "stem":  "网络体系结构可以定义为（　）。",
        "options":  [
                        "一种计算机网络的实现",
                        "执行计算机数据处理的软件模块",
                        "建立和使用通信硬件和软件的一套规则和规范",
                        "由ISO（国际标准化组织）制定的一个标准"
                    ],
        "answerIndex":  2,
        "explanation":  "网络体系结构是计算机网络各层及其协议的集合，是通信硬件和软件应遵循的规则与规范，不是具体实现，也不等同于某一个标准。"
    },
    {
        "type":  "choice",
        "stem":  "计算机网络必须是由相互（　）的计算机组成。",
        "options":  [
                        "独立自治",
                        "连接",
                        "通讯",
                        "分离"
                    ],
        "answerIndex":  0,
        "explanation":  "计算机网络由多台具有独立自治能力的计算机通过通信链路互连而成，强调各计算机独立自治。"
    },
    {
        "type":  "choice",
        "stem":  "第N层是N-1层的（　）。",
        "options":  [
                        "子系统",
                        "实体",
                        "用户",
                        "服务提供者"
                    ],
        "answerIndex":  2,
        "explanation":  "在分层体系中，第 N 层是第 N-1 层的服务提供者，第 N-1 层是第 N 层的服务使用者。"
    },
    {
        "type":  "choice",
        "stem":  "一旦中心节点出现故障则整个网络瘫痪的局域网拓扑结构是（　）。",
        "options":  [
                        "星型结构",
                        "树型结构",
                        "总线型结构",
                        "环型结构"
                    ],
        "answerIndex":  0,
        "explanation":  "星型拓扑中所有站点都连接到中心节点，中心节点一旦故障，整个网络就会瘫痪。"
    },
    {
        "type":  "choice",
        "stem":  "网络层、数据链路层和物理层传输的数据单位分别是（　）。",
        "options":  [
                        "报文、帧、比特",
                        "包、报文、比特",
                        "包、帧、比特",
                        "数据块、分组、比特"
                    ],
        "answerIndex":  2,
        "explanation":  "网络层传输分组（包），数据链路层传输帧，物理层传输比特流。"
    },
    {
        "type":  "choice",
        "stem":  "电路交换是用（　）将发方与收方连接起来并持续到对话结束的技术。",
        "options":  [
                        "两条路径",
                        "一条单一通路",
                        "三条不同路径",
                        "一条可变化的路径"
                    ],
        "answerIndex":  1,
        "explanation":  "电路交换在通信前建立一条端到端的专用物理通路，并一直保持到通信结束。"
    },
    {
        "type":  "choice",
        "stem":  "为采用拨号方式联入Internet网络，（　）是不必要的。",
        "options":  [
                        "电话线",
                        "一个MODEM",
                        "一个Internet账号",
                        "一台打印机"
                    ],
        "answerIndex":  3,
        "explanation":  "拨号上网需要电话线、调制解调器和 Internet 账号，打印机不是必需设备。"
    },
    {
        "type":  "choice",
        "stem":  "若网络形状是由站点和连接站点的链路组成的一个闭合环，则称这种拓扑结构为（　）。",
        "options":  [
                        "星形拓扑",
                        "总线拓扑",
                        "环形拓扑",
                        "树形拓扑"
                    ],
        "answerIndex":  2,
        "explanation":  "站点与连接站点的链路组成闭合环，这种拓扑称为环形拓扑，数据沿环逐站传递。"
    },
    {
        "type":  "choice",
        "stem":  "在局域网参考模型中，两个系统的同等实体按协议进行通信。在一个系统中，上下层之间则通过接口进行通信，用（　）来定义接口。",
        "options":  [
                        "服务原语",
                        "服务访问点",
                        "服务数据单元",
                        "协议数据单元"
                    ],
        "answerIndex":  1,
        "explanation":  "同一系统中上下层之间通过服务访问点（SAP）交互，SAP 就是层间接口。"
    },
    {
        "type":  "choice",
        "stem":  "网络协议主要要素为（　）。",
        "options":  [
                        "数据格式、编码、信号电平",
                        "数据格式、控制信息、速度匹配",
                        "语法、语义、同步",
                        "编码、控制信息、同步"
                    ],
        "answerIndex":  2,
        "explanation":  "网络协议三要素是语法、语义和同步（时序），分别规定数据格式、含义和先后顺序。"
    },
    {
        "type":  "choice",
        "stem":  "关于计算机网络，以下说法哪个正确（　）。",
        "options":  [
                        "网络就是计算机的集合",
                        "网络可提供远程用户共享网络资源，但可靠性很差",
                        "网络是通信、计算机和微电子技术相结合的产物",
                        "当今世界规模最大的网络是因特网"
                    ],
        "answerIndex":  3,
        "explanation":  "因特网是当今世界规模最大的网络；网络不是计算机的简单集合，其可靠性也不差。"
    },
    {
        "type":  "choice",
        "stem":  "下面四种答案中，哪一种属于网络操作系统（　）。",
        "options":  [
                        "DOS操作系统",
                        "Windows98操作系统",
                        "WindowsNT操作系统",
                        "数据库操作系统"
                    ],
        "answerIndex":  2,
        "explanation":  "Windows NT 是网络操作系统，DOS 和 Windows 98 属于单机操作系统。"
    },
    {
        "type":  "choice",
        "stem":  "计算机网络最基本的功能是（　）。",
        "options":  [
                        "降低成本",
                        "打印文件",
                        "资源共享",
                        "文件调用"
                    ],
        "answerIndex":  2,
        "explanation":  "计算机网络最基本的功能是资源共享，包括硬件、软件和数据资源。"
    },
    {
        "type":  "choice",
        "stem":  "带宽最宽、信号传输衰减最小、抗干扰能力最强的传输介质是（　）。",
        "options":  [
                        "双绞线",
                        "光纤",
                        "同轴电缆",
                        "无线信道"
                    ],
        "answerIndex":  1,
        "explanation":  "光纤带宽最宽、传输衰减最小、抗电磁干扰能力最强。"
    },
    {
        "type":  "choice",
        "stem":  "在下列多路复用技术中，（　）具有动态分配时隙的功能。",
        "options":  [
                        "频分多路复用",
                        "同步时分多路复用",
                        "统计时分多路复用",
                        "波分多路复用"
                    ],
        "answerIndex":  2,
        "explanation":  "统计时分多路复用按需动态分配时隙，从而提高信道利用率。"
    },
    {
        "type":  "choice",
        "stem":  "半双工支持哪一种类型的数据流（　）。",
        "options":  [
                        "一个方向",
                        "同时在两个方向",
                        "两个方向，但每一时刻仅可以在一个方向上有数据流",
                        "以上都不是"
                    ],
        "answerIndex":  2,
        "explanation":  "半双工可以双向传输，但同一时刻只能有一个方向的数据流。"
    },
    {
        "type":  "choice",
        "stem":  "物理层的信息交换是（　）。",
        "options":  [
                        "完全没有逻辑结构，只是单纯的比特流传输",
                        "有一定的逻辑结构，再加上比特流传输",
                        "带有复杂的逻辑结构，通过比特流传输实现",
                        "没有逻辑结构，但不只是比特流传输"
                    ],
        "answerIndex":  0,
        "explanation":  "物理层只负责比特流的传输，不关心比特之间的逻辑结构。"
    },
    {
        "type":  "choice",
        "stem":  "下面不是物理层的主要特性的是（　）。",
        "options":  [
                        "机械特性",
                        "电气特性",
                        "功能特性",
                        "交互特性"
                    ],
        "answerIndex":  3,
        "explanation":  "物理层的四个特性是机械、电气、功能和过程（规程）特性，没有“交互特性”。"
    },
    {
        "type":  "choice",
        "stem":  "IEEE802.3物理层标准中的10BASE-T标准采用的传输介质（　）。",
        "options":  [
                        "双绞线",
                        "粗同轴电缆",
                        "细同轴电缆",
                        "光纤"
                    ],
        "answerIndex":  0,
        "explanation":  "10BASE-T 中的 T 表示双绞线（Twisted Pair），因此采用双绞线作为传输介质。"
    },
    {
        "type":  "choice",
        "stem":  "按频率分割信道的方法叫（ ）。",
        "options":  [
                        "FDM",
                        "TDM",
                        "WDM",
                        "STDM"
                    ],
        "answerIndex":  0,
        "explanation":  "按频率划分信道的方法称为频分复用（FDM）。"
    },
    {
        "type":  "choice",
        "stem":  "在同一个信道上的同一时刻，能够进行双向数据传送的通信方式是（　）。",
        "options":  [
                        "单工",
                        "半双工",
                        "全双工",
                        "上述三种均不是"
                    ],
        "answerIndex":  2,
        "explanation":  "全双工允许通信双方在同一时刻同时发送和接收数据。"
    },
    {
        "type":  "choice",
        "stem":  "采用曼彻斯特编码，100Mbps传输速率所需要的调制速率为（　）。",
        "options":  [
                        "200Mbaud",
                        "400Mbaud",
                        "50Mbaud",
                        "100Mbaud"
                    ],
        "answerIndex":  0,
        "explanation":  "曼彻斯特编码每个比特需要两个信号状态，因此 100Mbps 需要 200Mbaud 的调制速率。"
    },
    {
        "type":  "choice",
        "stem":  "在码元速率为1600波特的调制解调器中，采用8PSK（8相位）技术，可获得的数据速率为（　）。",
        "options":  [
                        "2400bps",
                        "4800bps",
                        "9600bps",
                        "1200bps"
                    ],
        "answerIndex":  1,
        "explanation":  "8PSK 每个码元携带 3 比特，1600 波特 × 3 = 4800bps。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪一项不是网卡的基本功能（　）。",
        "options":  [
                        "数据转换",
                        "路由选择",
                        "网络存取控制",
                        "数据缓存"
                    ],
        "answerIndex":  1,
        "explanation":  "路由选择是网络层（路由器）的功能；网卡负责数据转换、网络存取控制和数据缓存。"
    },
    {
        "type":  "choice",
        "stem":  "在数据通讯的过程中，将模拟信号还原成数字信号的过程称为（　）。",
        "options":  [
                        "调制",
                        "解调",
                        "流量控制",
                        "差错控制"
                    ],
        "answerIndex":  1,
        "explanation":  "把模拟信号还原为数字信号的过程称为解调，调制解调器成对完成调制与解调。"
    },
    {
        "type":  "choice",
        "stem":  "信号的电平随时间连续变化，这类信号称为（　）。",
        "options":  [
                        "模拟信号",
                        "传输信号",
                        "同步信号",
                        "数字信号"
                    ],
        "answerIndex":  0,
        "explanation":  "电平随时间连续变化的信号是模拟信号；数字信号只取离散的电平值。"
    },
    {
        "type":  "choice",
        "stem":  "数据通信中的信道传输速率单位用bps表示（　）。",
        "options":  [
                        "字节/秒",
                        "位/秒",
                        "k位/秒",
                        "k字节/秒"
                    ],
        "answerIndex":  1,
        "explanation":  "bps 表示比特每秒（位/秒），是信道传输速率的单位。"
    },
    {
        "type":  "choice",
        "stem":  "数据通信中的信道传输速率单位是bits/秒，被称为（　），而每秒钟电位变化的次数被称为（　）。",
        "options":  [
                        "数率、比特率",
                        "频率、波特率",
                        "比特率、波特率",
                        "波特率、比特率"
                    ],
        "answerIndex":  2,
        "explanation":  "bits/s 是比特率，每秒钟电位变化的次数是波特率；采用多元调制时两者数值不同。"
    },
    {
        "type":  "choice",
        "stem":  "双绞线分（　）双绞线和（　）双绞线两类。",
        "options":  [
                        "基带、宽带",
                        "基带、窄带",
                        "屏蔽、非屏蔽",
                        "屏蔽、基带"
                    ],
        "answerIndex":  2,
        "explanation":  "双绞线分为屏蔽双绞线（STP）和非屏蔽双绞线（UTP）两类。"
    },
    {
        "type":  "choice",
        "stem":  "Hub是（　）。",
        "options":  [
                        "网卡",
                        "交换机",
                        "集线器",
                        "路由器"
                    ],
        "answerIndex":  2,
        "explanation":  "Hub 是集线器，工作在物理层，多个端口共享同一带宽。"
    },
    {
        "type":  "choice",
        "stem":  "（　）是实现数字信号和模拟信号转换的设备。",
        "options":  [
                        "网卡",
                        "调制解调器",
                        "网络线",
                        "都不是"
                    ],
        "answerIndex":  1,
        "explanation":  "调制解调器（Modem）完成数字信号与模拟信号之间的相互转换。"
    },
    {
        "type":  "choice",
        "stem":  "当网桥检测到一个数据包携带的目的地址与源地址属于同一个网段时，网桥会怎样处理？（　）",
        "options":  [
                        "把数据转发到网络的其他网段",
                        "不再把数据转发到网络的其他网段",
                        "在两个网段间传送数据",
                        "在工作在不同协议的网络间传送数据"
                    ],
        "answerIndex":  1,
        "explanation":  "目的地址与源地址属于同一网段时，网桥不再把该帧转发到其他网段，起到过滤作用。"
    },
    {
        "type":  "choice",
        "stem":  "比特串01111101000111110010在接收站经过删除“0”比特后的代码为：（　）",
        "options":  [
                        "01111101000111110010",
                        "011111100011111010",
                        "0111111000111110010",
                        "011111010011111010"
                    ],
        "answerIndex":  1,
        "explanation":  "比特填充规则：发送端每出现 5 个连续 1 就插入一个 0，接收端收到 5 个连续 1 后删除其后的 0，据此还原原始比特串。"
    },
    {
        "type":  "choice",
        "stem":  "采用CRC校验的生成多项式为G(x)=x16+x15+x2+1，它产生的校验码是（　）位。",
        "options":  [
                        "2",
                        "4",
                        "16",
                        "32"
                    ],
        "answerIndex":  2,
        "explanation":  "CRC 校验码的位数等于生成多项式的最高次数，G(x) 最高次为 16，故校验码为 16 位。"
    },
    {
        "type":  "choice",
        "stem":  "对于基带CSMA/CD而言，为了确保发送站点在传输时能检测到可能存在的冲突，数据帧的发送时延至少等于信号传播时延的（　）。",
        "options":  [
                        "1倍",
                        "2倍",
                        "4倍",
                        "3倍"
                    ],
        "answerIndex":  1,
        "explanation":  "CSMA/CD 要求数据帧的发送时延至少为信号传播时延的 2 倍，才能保证发送期间检测到冲突。"
    },
    {
        "type":  "choice",
        "stem":  "网桥是用于哪一层的设备（　）。",
        "options":  [
                        "物理层",
                        "数据链路层",
                        "网络层",
                        "高层"
                    ],
        "answerIndex":  1,
        "explanation":  "网桥工作在数据链路层，根据 MAC 地址转发和过滤数据帧。"
    },
    {
        "type":  "choice",
        "stem":  "HDLC是哪一层的协议（　）。",
        "options":  [
                        "物理层",
                        "数据链路层",
                        "网络层",
                        "高层"
                    ],
        "answerIndex":  1,
        "explanation":  "HDLC 是数据链路层协议，用于面向比特的同步数据传输。"
    },
    {
        "type":  "choice",
        "stem":  "224.0.0.5代表的是（　）。",
        "options":  [
                        "主机地址",
                        "广播地址",
                        "组播地址",
                        "MAC地址"
                    ],
        "answerIndex":  2,
        "explanation":  "224.0.0.5 属于 D 类地址范围，是组播地址（OSPF 路由器组播地址）。"
    },
    {
        "type":  "choice",
        "stem":  "每个子网有不多于58台计算机，最合适的子网掩码为（　）。",
        "options":  [
                        "255.255.255.192",
                        "255.255.255.248",
                        "255.255.255.0",
                        "255.255.255.240"
                    ],
        "answerIndex":  0,
        "explanation":  "58 台主机需要 6 位主机号（2^6=64），子网掩码为 /26，即 255.255.255.192。"
    },
    {
        "type":  "choice",
        "stem":  "实现将IP地址解析为物理地址的协议为（　）。",
        "options":  [
                        "ARP",
                        "RARP",
                        "ICMP",
                        "DNS"
                    ],
        "answerIndex":  0,
        "explanation":  "ARP 把 IP 地址解析为 MAC（物理）地址，RARP 则相反。"
    },
    {
        "type":  "choice",
        "stem":  "以下列出的IP地址中，不能作为源地址的是（　）。",
        "options":  [
                        "0.0.0.0",
                        "127.0.0.1",
                        "100.255.255.255",
                        "10.0.0.1"
                    ],
        "answerIndex":  2,
        "explanation":  "100.255.255.255 是 100.0.0.0/8 的定向广播地址，不能作为源地址使用。"
    },
    {
        "type":  "choice",
        "stem":  "因特网中的IP地址由两部分组成，前面一个部分称为（　）。",
        "options":  [
                        "帧头",
                        "主机标识",
                        "正文",
                        "网络标识"
                    ],
        "answerIndex":  3,
        "explanation":  "IP 地址由网络标识和主机标识两部分组成，前面一部分是网络标识。"
    },
    {
        "type":  "choice",
        "stem":  "子网掩码255.255.192.0所对应的网络前缀长度是（　）。",
        "options":  [
                        "8",
                        "15",
                        "24",
                        "18"
                    ],
        "answerIndex":  3,
        "explanation":  "255.255.192.0 的前 18 位为 1，对应网络前缀长度 /18。"
    },
    {
        "type":  "choice",
        "stem":  "下列为合法的IP地址为（　）。",
        "options":  [
                        "10.198.256.48",
                        "172.168.210.256",
                        "193.168.1.10",
                        "210.254.10.0"
                    ],
        "answerIndex":  2,
        "explanation":  "193.168.1.10 是合法 IP 地址；256 超出单字节范围，210.254.10.0 的主机位全 0，是网络地址。"
    },
    {
        "type":  "choice",
        "stem":  "下列设备中，可隔绝广播风暴的是（　）。",
        "options":  [
                        "集线器",
                        "交换机",
                        "MODEM",
                        "路由器"
                    ],
        "answerIndex":  3,
        "explanation":  "路由器隔离广播域，可以阻止广播风暴扩散；集线器和交换机不隔离广播域。"
    },
    {
        "type":  "choice",
        "stem":  "若两台主机在同一子网中，则两台主机的IP地址分别与它们的子网掩码相“与”的结果一定（　）。",
        "options":  [
                        "为全0",
                        "相同",
                        "为全1",
                        "不相同"
                    ],
        "answerIndex":  1,
        "explanation":  "同一子网内两台主机的 IP 地址与子网掩码相与，得到相同的网络号。"
    },
    {
        "type":  "choice",
        "stem":  "IPv6的IP地址是（　）位的。",
        "options":  [
                        "16",
                        "32",
                        "64",
                        "128"
                    ],
        "answerIndex":  3,
        "explanation":  "IPv6 地址长度为 128 位，远大于 IPv4 的 32 位。"
    },
    {
        "type":  "choice",
        "stem":  "RIP规定，有限路径长度不得超过（　）。",
        "options":  [
                        "15",
                        "20",
                        "40",
                        "60"
                    ],
        "answerIndex":  0,
        "explanation":  "RIP 以跳数为度量，最大跳数为 15，16 表示目标不可达。"
    },
    {
        "type":  "choice",
        "stem":  "用十六进制表示法为0xC0290614的IP地址若采用点分十进制表示为（　）。",
        "options":  [
                        "192.29.6.20",
                        "192.41.6.20",
                        "0.0.29.6.14",
                        "0.0.41.6.20"
                    ],
        "answerIndex":  1,
        "explanation":  "0xC0290614 按字节转换为十进制即 192.41.6.20。"
    },
    {
        "type":  "choice",
        "stem":  "Internet的网络层含有四个重要的协议，分别为（　）。",
        "options":  [
                        "IP，ICMP，ARP，UDP",
                        "TCP，ICMP，UDP，ARP",
                        "IP，ICMP，ARP，RARP",
                        "UDP，IP，ICMP，RARP"
                    ],
        "answerIndex":  2,
        "explanation":  "网络层主要协议有 IP、ICMP、ARP 和 RARP；TCP、UDP 属于传输层。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪个属于无连接的服务（　）。",
        "options":  [
                        "物理层电路交换",
                        "数据链路层PPP",
                        "网络层IP",
                        "传输层TCP"
                    ],
        "answerIndex":  2,
        "explanation":  "IP 提供无连接的数据报服务，不保证可靠交付。"
    },
    {
        "type":  "choice",
        "stem":  "B类地址中用（　）位来标识网络中的一台主机。",
        "options":  [
                        "8",
                        "14",
                        "16",
                        "24"
                    ],
        "answerIndex":  2,
        "explanation":  "B 类地址前 16 位为网络号，用 16 位表示主机号。"
    },
    {
        "type":  "choice",
        "stem":  "在数据传输过程中路由是在（　）实现的。",
        "options":  [
                        "运输层",
                        "物理层",
                        "网络层",
                        "应用层"
                    ],
        "answerIndex":  2,
        "explanation":  "路由选择由网络层的路由器完成，根据路由表选择转发路径。"
    },
    {
        "type":  "choice",
        "stem":  "在TCP/IP（IPv4）协议下，每一台主机设定一个唯一的（　）位二进制的IP地址。",
        "options":  [
                        "16",
                        "32",
                        "8",
                        "4"
                    ],
        "answerIndex":  1,
        "explanation":  "IPv4 地址是 32 位二进制数，通常写成点分十进制形式。"
    },
    {
        "type":  "choice",
        "stem":  "因特网利用浏览器，查看某Web主页时，在地址栏中也可填入（　）格式的地址。",
        "options":  [
                        "210.37.40.54",
                        "198.4.135",
                        "28.AA.5",
                        "210.37.AA.3"
                    ],
        "answerIndex":  0,
        "explanation":  "210.37.40.54 是合法的点分十进制 IP 地址格式。"
    },
    {
        "type":  "choice",
        "stem":  "下面哪一项属于应用层协议？（ ）",
        "options":  [
                        "HTTP",
                        "IP",
                        "TCP",
                        "ARP"
                    ],
        "answerIndex":  0,
        "explanation":  "HTTP（超文本传输协议）工作在应用层；IP 属于网络层，TCP 属于传输层，ARP 用于 IP 地址到 MAC 地址的解析。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪一项是描述网络拥塞现象的指标？（ ）",
        "options":  [
                        "带宽利用率",
                        "丢包率",
                        "时延抖动",
                        "吞吐量"
                    ],
        "answerIndex":  1,
        "explanation":  "网络拥塞时路由器队列溢出、分组被丢弃，丢包率会明显上升，因此丢包率是描述网络拥塞的重要指标。"
    },
    {
        "type":  "choice",
        "stem":  "下列关于传输层和网络层的关系，正确的是？（ ）",
        "options":  [
                        "传输层是网络层的上层",
                        "网络层是传输层的上层",
                        "两者平级",
                        "两者没有关系"
                    ],
        "answerIndex":  0,
        "explanation":  "传输层位于网络层之上，为应用进程提供端到端的通信服务；网络层负责分组的寻址与路由转发。"
    },
    {
        "type":  "choice",
        "stem":  "下列属于网络层功能的是？（ ）",
        "options":  [
                        "进程寻址",
                        "路由选择",
                        "流量控制",
                        "可靠传输"
                    ],
        "answerIndex":  1,
        "explanation":  "网络层负责分组转发和路由选择；进程寻址属于传输层，流量控制和可靠传输主要是传输层的功能。"
    },
    {
        "type":  "choice",
        "stem":  "子网掩码 255.255.248.0 对应的网络前缀长度是？（ ）",
        "options":  [
                        "19",
                        "20",
                        "21",
                        "22"
                    ],
        "answerIndex":  2,
        "explanation":  "255.255.248.0 的第三个字节为 248，即二进制 11111000，前两字节 16 位加 5 位得到网络前缀 /21。"
    },
    {
        "type":  "choice",
        "stem":  "IP 地址 172.16.0.0/16 划分为 /24 的子网，子网个数是？（ ）",
        "options":  [
                        "128",
                        "256",
                        "512",
                        "1024"
                    ],
        "answerIndex":  1,
        "explanation":  "从 /16 划分到 /24 需要向主机位借用 8 位，因此可得到 2^8 = 256 个子网。"
    },
    {
        "type":  "choice",
        "stem":  "SMTP 协议用于？（ ）",
        "options":  [
                        "接收邮件",
                        "发送邮件",
                        "网页浏览",
                        "文件传输"
                    ],
        "answerIndex":  1,
        "explanation":  "SMTP（简单邮件传输协议）用于发送邮件；POP3 和 IMAP 用于接收邮件，HTTP 用于网页浏览，FTP 用于文件传输。"
    },
    {
        "type":  "choice",
        "stem":  "下列端口号对应 HTTPS 协议的是？（ ）",
        "options":  [
                        "80",
                        "25",
                        "110",
                        "443"
                    ],
        "answerIndex":  3,
        "explanation":  "HTTPS 默认使用 TCP 443 端口；80 是 HTTP，25 是 SMTP，110 是 POP3。"
    },
    {
        "type":  "choice",
        "stem":  "POP3 协议的主要作用是？（ ）",
        "options":  [
                        "发送邮件",
                        "接收邮件",
                        "网页浏览",
                        "文件传输"
                    ],
        "answerIndex":  1,
        "explanation":  "POP3（邮局协议第 3 版）用于从邮件服务器接收邮件；SMTP 负责发送，HTTP 用于网页浏览，FTP 用于文件传输。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪个不是传输层协议？（ ）",
        "options":  [
                        "TCP",
                        "IP",
                        "UDP",
                        "SCTP"
                    ],
        "answerIndex":  1,
        "explanation":  "TCP、UDP 和 SCTP 都是传输层协议；IP 属于网络层，负责数据包的寻址和路由。"
    },
    {
        "type":  "choice",
        "stem":  "TCP 三次握手中，服务器发送的报文段中哪个标志位是 1？（ ）",
        "options":  [
                        "SYN",
                        "ACK",
                        "FIN",
                        "SYN + ACK"
                    ],
        "answerIndex":  3,
        "explanation":  "第二次握手时服务器同时置 SYN=1 和 ACK=1，所以正确选项是 SYN + ACK。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪个是 TCP 提供的服务？（ ）",
        "options":  [
                        "可靠的面向连接的字节流",
                        "无连接的数据报",
                        "尽力而为的传输",
                        "不保证顺序的传输"
                    ],
        "answerIndex":  0,
        "explanation":  "TCP 提供面向连接的、可靠的字节流服务；无连接、不可靠的尽力而为传输是 UDP/IP 的特点。"
    },
    {
        "type":  "choice",
        "stem":  "TCP 滑动窗口的作用是？（ ）",
        "options":  [
                        "拥塞控制",
                        "流量控制",
                        "差错控制",
                        "路由选择"
                    ],
        "answerIndex":  1,
        "explanation":  "TCP 利用滑动窗口根据接收方的接收能力控制发送速率，属于流量控制；拥塞控制则关注网络整体负载。"
    },
    {
        "type":  "choice",
        "stem":  "在 TCP 四次挥手过程中，客户端发送 FIN 报文段后进入什么状态？（ ）",
        "options":  [
                        "FIN_WAIT_1",
                        "FIN_WAIT_2",
                        "TIME_WAIT",
                        "CLOSE_WAIT"
                    ],
        "answerIndex":  0,
        "explanation":  "客户端主动关闭连接时先发送 FIN，随后进入 FIN_WAIT_1 状态，收到服务器 ACK 后进入 FIN_WAIT_2。"
    },
    {
        "type":  "choice",
        "stem":  "HTTP 默认使用的传输层协议和端口号是？（ ）",
        "options":  [
                        "TCP, 443",
                        "TCP, 80",
                        "UDP, 53",
                        "UDP, 161"
                    ],
        "answerIndex":  1,
        "explanation":  "HTTP 默认基于 TCP，使用 80 端口；443 是 HTTPS，53 是 DNS，161 是 SNMP。"
    },
    {
        "type":  "choice",
        "stem":  "下列关于 IP 地址说法正确的是？（ ）",
        "options":  [
                        "IP 地址是数据链路层地址",
                        "IP 地址是硬件地址",
                        "IP 地址是固定不变的",
                        "IP 地址是网络层地址"
                    ],
        "answerIndex":  3,
        "explanation":  "IP 地址是网络层逻辑地址；MAC 地址是数据链路层的硬件地址，IP 地址可随接入网络变化。"
    },
    {
        "type":  "choice",
        "stem":  "在以太网中，使用 MAC 地址作为寻址的协议是？（ ）",
        "options":  [
                        "IP",
                        "ARP",
                        "TCP",
                        "HTTP"
                    ],
        "answerIndex":  1,
        "explanation":  "ARP 根据 IP 地址查询目标主机的 MAC 地址，并以 MAC 地址在链路层封装和寻址帧。"
    },
    {
        "type":  "choice",
        "stem":  "以太网中检测冲突的机制是？（ ）",
        "options":  [
                        "CSMA/CD",
                        "CSMA/CA",
                        "TDMA",
                        "FDMA"
                    ],
        "answerIndex":  0,
        "explanation":  "传统以太网使用 CSMA/CD 进行载波监听和冲突检测；CSMA/CA 用于无线局域网，主要通过避免冲突来工作。"
    },
    {
        "type":  "choice",
        "stem":  "音频电话连接支持的带宽为 B=3KHz，而信噪比是 30dB，求信道的极限容量。（ ）",
        "options":  [
                        "30kbps",
                        "3kbps",
                        "15kbps",
                        "90kbps"
                    ],
        "answerIndex":  0,
        "explanation":  "信噪比 30 dB 表示 S/N=1000，由香农公式 C=B·log2(1+S/N)≈3kHz×log2(1001)≈30kbps。"
    },
    {
        "type":  "choice",
        "stem":  "以下哪个是正确的 MAC 地址？（ ）",
        "options":  [
                        "00-01-AA-08",
                        "00-01-AA-08-0D-80",
                        "1031",
                        "192.20.0.1"
                    ],
        "answerIndex":  1,
        "explanation":  "MAC 地址由 6 个字节组成，通常写成 12 位十六进制数，格式如 00-01-AA-08-0D-80。"
    },
    {
        "type":  "choice",
        "stem":  "以太网地址是由（ ）字节组成的。",
        "options":  [
                        "3",
                        "6",
                        "4",
                        "5"
                    ],
        "answerIndex":  1,
        "explanation":  "以太网 MAC 地址长度是 48 位，即 6 个字节。"
    },
    {
        "type":  "choice",
        "stem":  "在以太网中，当一台主机发送数据时，总线上所有计算机都能检测到这个数据信号，只有数据帧中的目的地址与某主机的地址一致时，该主机才接收这个数据帧。这里所提到的地址是（ ）。",
        "options":  [
                        "MAC 地址",
                        "IP 地址",
                        "端口",
                        "地理位置"
                    ],
        "answerIndex":  0,
        "explanation":  "以太网帧使用 MAC 地址标识目的主机，网卡只接收目的 MAC 地址匹配的帧，因此这里是 MAC 地址。"
    },
    {
        "type":  "choice",
        "stem":  "50Mbps 交换式以太网的全双工端口带宽为（ ）。",
        "options":  [
                        "200Mbps",
                        "100Mbps",
                        "150Mbps",
                        "300Mbps"
                    ],
        "answerIndex":  1,
        "explanation":  "全双工端口可同时发送和接收，每个方向 50Mbps，所以端口总带宽为 50+50=100Mbps。"
    },
    {
        "type":  "choice",
        "stem":  "CSMA/CD 是一种（ ）工作方式。",
        "options":  [
                        "全双工",
                        "半双工",
                        "单工",
                        "其他方式"
                    ],
        "answerIndex":  1,
        "explanation":  "CSMA/CD 的站点一边发送一边检测冲突，需要共享信道，属于半双工工作方式。"
    },
    {
        "type":  "choice",
        "stem":  "一个使用 CSMA/CA 的网络上，计算机 A 的帧间隔是 2 时隙，计算机 B 的帧间隔是 6 时隙，如果计算机 C 使用（ ）帧间隔可以获得最高优先级。",
        "options":  [
                        "8 时隙",
                        "5 时隙",
                        "3 时隙",
                        "1 时隙"
                    ],
        "answerIndex":  3,
        "explanation":  "帧间隔越短，站点等待越少、优先级越高；1 时隙是选项中最短的，因此可获得最高优先级。"
    },
    {
        "type":  "choice",
        "stem":  "一个 C 类地址，采用了 255.255.255.224 作为子网掩码，那么这个 C 类地址可以划分为（ ）个子网。",
        "options":  [
                        "4",
                        "8",
                        "16",
                        "32"
                    ],
        "answerIndex":  1,
        "explanation":  "C 类地址默认前缀为 /24，掩码 255.255.255.224 为 /27，借用了 3 位主机位，可划分子网数 2^3 = 8。"
    },
    {
        "type":  "choice",
        "stem":  "1 个划分 1000 个子网的 B 类地址，其子网掩码为 （ ）。",
        "options":  [
                        "255.255.255.0",
                        "255.0.0.0",
                        "255.255.255.192",
                        "255.254.0.0"
                    ],
        "answerIndex":  2,
        "explanation":  "B 类地址默认 /16，划分 1000 个子网至少需要 10 位（2^10=1024），因此前缀为 /26，掩码是 255.255.255.192。"
    },
    {
        "type":  "choice",
        "stem":  "假定一台主机的 IP 地址是 222.205.74.56，子网掩码为 255.255.240.0，该子网地址为（ ）。",
        "options":  [
                        "222.205.0.0",
                        "222.205.64.0",
                        "222.205.72.0",
                        "222.205.74.0"
                    ],
        "answerIndex":  1,
        "explanation":  "74 的二进制为 01001010，与 240（11110000）按位与得 01000000，即 64，所以子网地址为 222.205.64.0。"
    },
    {
        "type":  "choice",
        "stem":  "主机号全为 0 的 IP 地址是（ ）。",
        "options":  [
                        "网络地址",
                        "广播地址",
                        "回送地址",
                        "0 地址"
                    ],
        "answerIndex":  0,
        "explanation":  "主机号全为 0 表示本网络地址；主机号全为 1 表示广播地址。"
    },
    {
        "type":  "choice",
        "stem":  "以下（ ）协议完成了从网卡 MAC 地址到 IP 地址的映射。",
        "options":  [
                        "RARP 协议",
                        "ARP 协议",
                        "IGMP 协议",
                        "ICMP 协议"
                    ],
        "answerIndex":  0,
        "explanation":  "RARP 完成从 MAC 地址到 IP 地址的映射；ARP 完成从 IP 地址到 MAC 地址的映射。"
    },
    {
        "type":  "choice",
        "stem":  "一个 C 类网，需要将网络分为 8 个子网，每个子网最多 15 台主机，下列合适的掩码？（ ）",
        "options":  [
                        "255.255.255.240",
                        "255.255.255.224",
                        "255.255.255.248",
                        "没有合适的子网掩码"
                    ],
        "answerIndex":  3,
        "explanation":  "分为 8 个子网需借 3 位主机位（/27），此时每个子网可用主机数为 2^5-2=30，超过 15 台；若限制每子网最多 15 台，掩码需为 /28，但那样会得到 16 个子网，因此没有合适的子网掩码。"
    },
    {
        "type":  "choice",
        "stem":  "IP 地址 190.223.27.13/26 的网络地址 （ ）。",
        "options":  [
                        "190.0.0.0",
                        "190.223.0.0",
                        "190.223.27.0",
                        "190.223.27.1"
                    ],
        "answerIndex":  2,
        "explanation":  "掩码 /26 为 255.255.255.192，27 与 192 按位与为 0，所以网络地址是 190.223.27.0。"
    },
    {
        "type":  "choice",
        "stem":  "路由技术的核心内容是 （ ）。",
        "options":  [
                        "路由算法和协议",
                        "提高路由器性能方法",
                        "网络地址复用方法",
                        "网络安全技术"
                    ],
        "answerIndex":  0,
        "explanation":  "路由技术的核心是路由算法和路由协议，它们决定分组如何从源网络转发到目的网络。"
    },
    {
        "type":  "choice",
        "stem":  "在 Internet 的几种路由协议中，（ ）采用了链路状态路由算法。",
        "options":  [
                        "RIP",
                        "BGP",
                        "OSPF",
                        "NAT"
                    ],
        "answerIndex":  2,
        "explanation":  "OSPF 采用链路状态路由算法；RIP 使用距离向量算法，BGP 是路径向量协议，NAT 用于地址转换。"
    },
    {
        "type":  "choice",
        "stem":  "TCP/IP 是（ ）使用的协议标准。",
        "options":  [
                        "Novell 网",
                        "ATM 网",
                        "以太网",
                        "Internet"
                    ],
        "answerIndex":  3,
        "explanation":  "TCP/IP 是 Internet 使用的协议标准，也常称为 Internet 协议族。"
    },
    {
        "type":  "choice",
        "stem":  "将主机域名解析为 IP 地址的方法有 （ ）。",
        "options":  [
                        "用电子邮件",
                        "用 DNS",
                        "用文件传输",
                        "用 passwd 文件"
                    ],
        "answerIndex":  1,
        "explanation":  "DNS（域名系统）负责将主机域名解析为对应的 IP 地址。"
    },
    {
        "type":  "choice",
        "stem":  "TCP/IP 协议应用层中 HTTP 协议与传输层进行交换数据的端口号是（ ）。",
        "options":  [
                        "80",
                        "110",
                        "21",
                        "28"
                    ],
        "answerIndex":  0,
        "explanation":  "HTTP 默认使用 80 端口；110 是 POP3，21 是 FTP，28 不是常见应用层端口。"
    },
    {
        "type":  "choice",
        "stem":  "在 TCP 数据段的布局格式中，头开始的固定格式长度是（ ）。",
        "options":  [
                        "20 字节",
                        "24 字节",
                        "32 字节",
                        "36 字节"
                    ],
        "answerIndex":  0,
        "explanation":  "TCP 首部固定部分的长度是 20 字节，最多可加上 40 字节选项，因此首部最长 60 字节。"
    },
    {
        "type":  "choice",
        "stem":  "UDP 数据报比 IP 数据报多提供了（ ）服务。",
        "options":  [
                        "流量控制",
                        "拥塞控制",
                        "端口功能",
                        "路由转发"
                    ],
        "answerIndex":  2,
        "explanation":  "UDP 在 IP 之上增加了端口号，用于区分主机中的不同应用进程；UDP 不提供流量控制和拥塞控制。"
    },
    {
        "type":  "choice",
        "stem":  "TCP/IP 是互联网络重要的通信协议，有许多实用程序基于此协议，下面（ ）程序不在此列。",
        "options":  [
                        "电子邮件",
                        "文件传输",
                        "WWW 浏览",
                        "字处理"
                    ],
        "answerIndex":  3,
        "explanation":  "电子邮件、文件传输和 WWW 浏览都依赖 TCP/IP 协议；字处理属于本地文档编辑，不是网络通信程序。"
    },
    {
        "type":  "choice",
        "stem":  "FTP 服务器侦听用户连接请求的端口是（ ）",
        "options":  [
                        "21",
                        "23",
                        "70",
                        "80"
                    ],
        "answerIndex":  0,
        "explanation":  "FTP 控制连接使用 21 端口，数据连接使用 20 端口；23 是 Telnet，80 是 HTTP。"
    },
    {
        "type":  "fill",
        "stem":  "计算机网络是现代[1]________技术和现代[2]________技术密切结合的产物。",
        "blanks":  [
                       [
                           "计算机"
                       ],
                       [
                           "通信"
                       ]
                   ],
        "explanation":  "计算机网络是现代计算机技术和通信技术密切结合的产物。"
    },
    {
        "type":  "fill",
        "stem":  "在物理层，数据传输的基本单位是[1]________。在数据链路层，数据传输的基本单位是[2]________。",
        "blanks":  [
                       [
                           "比特"
                       ],
                       [
                           "帧"
                       ]
                   ],
        "explanation":  "物理层传输的基本单位是比特，数据链路层传输的基本单位是帧。"
    },
    {
        "type":  "fill",
        "stem":  "网桥工作在[1]________层。路由器工作在[2]________层。",
        "blanks":  [
                       [
                           "数据链路"
                       ],
                       [
                           "网络"
                       ]
                   ],
        "explanation":  "网桥工作在数据链路层，路由器工作在网络层。"
    },
    {
        "type":  "fill",
        "stem":  "在计算机网络中[1]________和[2]________的集合称为网络体系结构。",
        "blanks":  [
                       [
                           "分层"
                       ],
                       [
                           "各层协议"
                       ]
                   ],
        "explanation":  "网络体系结构是分层结构和各层协议的集合。"
    },
    {
        "type":  "fill",
        "stem":  "计算机网络的功能主要表现在[1]________、[2]________两个方面。",
        "blanks":  [
                       [
                           "数据通信"
                       ],
                       [
                           "资源共享"
                       ]
                   ],
        "explanation":  "计算机网络的功能主要表现在数据通信和资源共享两个方面。"
    },
    {
        "type":  "fill",
        "stem":  "计算机网络的三种数据交换方式是[1]________、[2]________、分组交换。",
        "blanks":  [
                       [
                           "电路交换"
                       ],
                       [
                           "报文交换"
                       ]
                   ],
        "explanation":  "三种数据交换方式是电路交换、报文交换和分组交换。"
    },
    {
        "type":  "fill",
        "stem":  "串行数据通信的方向性结构有单工通信，即[1]________通信和[2]________通信三种方式。",
        "blanks":  [
                       [
                           "半双工"
                       ],
                       [
                           "全双工"
                       ]
                   ],
        "explanation":  "串行通信按方向分为单工、半双工和全双工三种方式。"
    },
    {
        "type":  "fill",
        "stem":  "光纤分为[1]________和[2]________光纤。",
        "blanks":  [
                       [
                           "单模"
                       ],
                       [
                           "多模"
                       ]
                   ],
        "explanation":  "光纤分为单模光纤和多模光纤。"
    },
    {
        "type":  "fill",
        "stem":  "在脉冲编码调制（PCM）的过程中分为三种[1]________、[2]________、编码。",
        "blanks":  [
                       [
                           "采样"
                       ],
                       [
                           "量化"
                       ]
                   ],
        "explanation":  "脉冲编码调制（PCM）包括采样、量化和编码三个步骤。"
    },
    {
        "type":  "fill",
        "stem":  "[1]________是运送消息的实体，[2]________是数据的电气或者电磁的表现。",
        "blanks":  [
                       [
                           "数据"
                       ],
                       [
                           "信号"
                       ]
                   ],
        "explanation":  "数据是运送消息的实体，信号是数据的电气或电磁表现。"
    },
    {
        "type":  "fill",
        "stem":  "Modem的作用是：在计算机发送数据时把计算机发出的[1]________“调制”成电话线能传输的[2]________。",
        "blanks":  [
                       [
                           "数据信号"
                       ],
                       [
                           "模拟信号"
                       ]
                   ],
        "explanation":  "Modem 发送时把计算机的数字信号调制成电话线可传输的模拟信号，接收时再解调还原。"
    },
    {
        "type":  "fill",
        "stem":  "常用的有线介质有[1]________、同轴电缆和[2]________三种。",
        "blanks":  [
                       [
                           "双绞线"
                       ],
                       [
                           "光纤"
                       ]
                   ],
        "explanation":  "常用的有线传输介质有双绞线、同轴电缆和光纤三种。"
    },
    {
        "type":  "fill",
        "stem":  "常用的多路复用技术有频分复用、[1]________和[2]________、码分复用。",
        "blanks":  [
                       [
                           "时分复用"
                       ],
                       [
                           "波分复用"
                       ]
                   ],
        "explanation":  "常用多路复用技术有频分复用、时分复用、波分复用和码分复用。"
    },
    {
        "type":  "fill",
        "stem":  "计算机内的传输是[1]________，而通信介质上的数据传输是[2]________。",
        "blanks":  [
                       [
                           "并行的"
                       ],
                       [
                           "串行的"
                       ]
                   ],
        "explanation":  "计算机内部传输是并行传输，通信介质上的数据传输通常是串行传输。"
    },
    {
        "type":  "fill",
        "stem":  "在采用电信号表达数据系统中，数据有[1]________和[2]________两种。",
        "blanks":  [
                       [
                           "数字信号"
                       ],
                       [
                           "模拟信号"
                       ]
                   ],
        "explanation":  "用电信号表达数据时，数据分为数字信号和模拟信号两种。"
    },
    {
        "type":  "fill",
        "stem":  "在一个网络中引入子网，就是将主机标识域进一步划分成[1]________和主机号，通过灵活定义[2]________的位数，可以控制每个子网的规模。",
        "blanks":  [
                       [
                           "子网号"
                       ],
                       [
                           "主机号"
                       ]
                   ],
        "explanation":  "引入子网就是把主机标识域进一步划分为子网号和主机号，通过定义主机号位数控制子网规模。"
    },
    {
        "type":  "fill",
        "stem":  "给定的IP地址为192.168.12.120，子网掩码是255.255.255.240，那么子网号是[1]________，主机号是[2]________。",
        "blanks":  [
                       [
                           "192.168.12.112"
                       ],
                       [
                           "二进制1000"
                       ]
                   ],
        "explanation":  "掩码 /28 的块大小为 16，120 落在 112~127 段，子网号为 192.168.12.112，主机号为 120-112=8，即二进制 1000。"
    },
    {
        "type":  "fill",
        "stem":  "判断两台机器是否在同一个子网中，需要用到[1]________，只是其主机标识部分全为[2]________。",
        "blanks":  [
                       [
                           "子网掩码"
                       ],
                       [
                           "0"
                       ]
                   ],
        "explanation":  "判断两台主机是否同属一个子网要用子网掩码，把主机标识部分置 0 得到网络地址后比较。"
    },
    {
        "type":  "fill",
        "stem":  "192.168.1.10/23的子网掩码是[1]________，[2]________是网络层中识别主机的唯一地址。",
        "blanks":  [
                       [
                           "255.255.254.0"
                       ],
                       [
                           "IP地址"
                       ]
                   ],
        "explanation":  "/23 的子网掩码是 255.255.254.0；IP 地址是网络层中识别主机的唯一地址。"
    },
    {
        "type":  "fill",
        "stem":  "IP地址由[1]________和[2]________两部分组成。",
        "blanks":  [
                       [
                           "网络"
                       ],
                       [
                           "主机"
                       ]
                   ],
        "explanation":  "IP 地址由网络号和主机号两部分组成。"
    },
    {
        "type":  "fill",
        "stem":  "在TCP/IP网络中测试连通性的常用命令是[1]________。IP地址11001101.00000011.01111111.00000011用十进制表示可写为[2]________。",
        "blanks":  [
                       [
                           "ping"
                       ],
                       [
                           "205.3.127.3"
                       ]
                   ],
        "explanation":  "测试连通性常用 ping 命令；11001101=205，00000011=3，01111111=127，00000011=3，故为 205.3.127.3。"
    },
    {
        "type":  "fill",
        "stem":  "常见的实用网络协议有[1]________、IPX/SPX和[2]________。",
        "blanks":  [
                       [
                           "TCP/IP"
                       ],
                       [
                           "OSI"
                       ]
                   ],
        "explanation":  "常见的实用网络协议有 TCP/IP、IPX/SPX 和 OSI 等协议体系。"
    },
    {
        "type":  "fill",
        "stem":  "子网掩码长度为[1]________bit，IP地址首位为0时为[2]________地址。",
        "blanks":  [
                       [
                           "32"
                       ],
                       [
                           "A类"
                       ]
                   ],
        "explanation":  "子网掩码长度为 32bit；IP 地址首位为 0 时属于 A 类地址。"
    },
    {
        "type":  "fill",
        "stem":  "最常用的两个内部网关协议是[1]________、[2]________。",
        "blanks":  [
                       [
                           "RIP"
                       ],
                       [
                           "OSPF"
                       ]
                   ],
        "explanation":  "最常用的两个内部网关协议是 RIP 和 OSPF。"
    },
    {
        "type":  "judgment",
        "stem":  "虚拟局域网其实只是局域网给用户提供的一种服务，并且是一种新型局域网。",
        "answer":  "错误",
        "explanation":  "错误。VLAN 是在局域网交换机上通过逻辑划分实现的虚拟工作组，并不是一种新型局域网。"
    },
    {
        "type":  "judgment",
        "stem":  "传统用户以太网最初是使用粗同轴电缆，后来演进到使用比较便宜的细同轴电缆，再后来发展为使用更便宜和更灵活的双绞线。",
        "answer":  "正确",
        "explanation":  "正确。以太网传输介质由粗同轴电缆发展到细同轴电缆，再发展到更便宜灵活的双绞线。"
    },
    {
        "type":  "judgment",
        "stem":  "适配器（即网卡）来实现数据链路层和物理层这两层的协议的硬件和软件。",
        "answer":  "正确",
        "explanation":  "正确。网卡（适配器）实现数据链路层和物理层两层的协议，是硬件与软件的结合。"
    },
    {
        "type":  "judgment",
        "stem":  "假如10个站通过一个10Mb/s的集线器相连，每一个站平均得到的带宽为：1Mb/s；如10个站通过一个100Mb/s的交换机相连，每一个站能得到的带宽为10Mb/s。",
        "answer":  "错误",
        "explanation":  "错误。交换机每个端口独享 100Mb/s，10 个站通过 100Mb/s 交换机相连时每站可得到 100Mb/s，而不是 10Mb/s。"
    },
    {
        "type":  "judgment",
        "stem":  "全双工通信，即通信的双方都可以发送信息，但不能双方同时发送。",
        "answer":  "错误",
        "explanation":  "错误。全双工允许通信双方在同一时刻同时发送和接收数据。"
    },
    {
        "type":  "judgment",
        "stem":  "在使用交换机的以太网中，所有的节点都可以同时收发数据。",
        "answer":  "正确",
        "explanation":  "正确。交换机的每个端口是独立的冲突域，在全双工模式下各端口所连主机可以同时发送和接收数据。"
    },
    {
        "type":  "judgment",
        "stem":  "RIP 协议采用了链路状态路由算法。",
        "answer":  "错误",
        "explanation":  "错误。RIP 使用距离向量路由算法，OSPF 才使用链路状态路由算法。"
    },
    {
        "type":  "judgment",
        "stem":  "主机 A ping 主机 B 时，ICMP 回显请求报文的目的 IP 地址是主机 B 的 IP 地址。",
        "answer":  "正确",
        "explanation":  "正确。ping 命令向目标主机发送 ICMP 回显请求，目的 IP 地址就是主机 B 的 IP 地址。"
    },
    {
        "type":  "judgment",
        "stem":  "HTTP 协议是无状态的。",
        "answer":  "正确",
        "explanation":  "正确。HTTP 本身是无状态协议，服务器不保留请求之间的状态，Cookie/Session 用于补充状态管理。"
    },
    {
        "type":  "judgment",
        "stem":  "DNS 使用 TCP 协议进行域名解析。",
        "answer":  "错误",
        "explanation":  "错误。DNS 查询通常使用 UDP 53 端口，只有在区域传送或响应报文较大时才使用 TCP。"
    },
    {
        "type":  "judgment",
        "stem":  "路由器工作在数据链路层，主要用于连接不同的局域网，并实现数据帧的转发。",
        "answer":  "错误",
        "explanation":  "错误。路由器工作在网络层，转发 IP 分组；工作在数据链路层并转发帧的是网桥、交换机等设备。"
    },
    {
        "type":  "judgment",
        "stem":  "RIP 协议适用于大型网络。",
        "answer":  "错误",
        "explanation":  "错误。RIP 限制最大跳数为 15，只适合小型网络；大型网络通常使用 OSPF、BGP 等路由协议。"
    },
    {
        "type":  "judgment",
        "stem":  "TCP 属于传输层协议，UDP 属于网络层协议。",
        "answer":  "错误",
        "explanation":  "错误。TCP 和 UDP 都属于传输层协议，UDP 不是网络层协议。"
    },
    {
        "type":  "judgment",
        "stem":  "ICMP 的一个重要作用就是分组网间探测 PING，用来测试两个主机间的连通性。",
        "answer":  "正确",
        "explanation":  "正确。ICMP 的回显请求与回显应答用于 PING，可测试两台主机之间的连通性。"
    },
    {
        "type":  "judgment",
        "stem":  "ARP 协议将 IP 地址解析为 MAC 地址。",
        "answer":  "正确",
        "explanation":  "正确。ARP 根据 IP 地址查询目标 MAC 地址；RARP 则根据 MAC 地址查询 IP 地址。"
    },
    {
        "type":  "judgment",
        "stem":  "网桥工作在数据链路层。",
        "answer":  "正确",
        "explanation":  "正确。网桥根据 MAC 地址在数据链路层转发帧，属于数据链路层设备。"
    },
    {
        "type":  "judgment",
        "stem":  "集线器工作在物理层。",
        "answer":  "正确",
        "explanation":  "正确。集线器工作在物理层，只对信号进行整形、放大和广播转发。"
    },
    {
        "type":  "judgment",
        "stem":  "信道复用技术可以将多路信号复用到同一条传输线路上进行传输，而不会混淆，因此能将该传输线路的带宽成倍增加。",
        "answer":  "错误",
        "explanation":  "错误。信道复用可以让多路信号共享同一传输线路，提高线路利用率，但不会使线路的总带宽成倍增加。"
    },
    {
        "type":  "judgment",
        "stem":  "交换机是多接口的网桥。",
        "answer":  "正确",
        "explanation":  "正确。交换机可以看作多端口网桥，依据 MAC 地址表在数据链路层转发帧。"
    },
    {
        "type":  "judgment",
        "stem":  "交换机可以隔离广播风暴。",
        "answer":  "错误",
        "explanation":  "错误。交换机不隔离广播域，广播帧会被转发到同一 VLAN 内的其他端口；隔离广播需要使用 VLAN 或路由器。"
    },
    {
        "type":  "judgment",
        "stem":  "个人计算机接入 Internet 网的主要方式是 PPP 拨号接入方式。",
        "answer":  "错误",
        "explanation":  "错误。个人计算机接入 Internet 的主要方式已是以太网宽带、Wi-Fi 等，PPP 拨号不是当前主要接入方式。"
    },
    {
        "type":  "judgment",
        "stem":  "IP 地址 192.168.1.255 是一个广播地址，作为源地址使用。",
        "answer":  "错误",
        "explanation":  "错误。在 /24 默认掩码下，192.168.1.255 是广播地址，不能作为源 IP 地址使用。"
    },
    {
        "type":  "judgment",
        "stem":  "TCP 协议能够保证数据可靠、有序、不丢失的传输。",
        "answer":  "正确",
        "explanation":  "正确。TCP 通过确认、重传、排序和流量控制等机制，提供可靠、有序、不丢失的字节流传输。"
    },
    {
        "type":  "judgment",
        "stem":  "UDP 协议提供可靠的数据传输服务。",
        "answer":  "错误",
        "explanation":  "错误。UDP 是无连接、不可靠的传输层协议，不保证数据报按序到达或不丢失。"
    }
]
};
