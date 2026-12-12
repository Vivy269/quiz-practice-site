/* 内置题库：《Linux 期末习题汇总》 */
window.QUIZ_PRESETS = window.QUIZ_PRESETS || {};
window.QUIZ_PRESETS['linux'] = {
  name: '《Linux 期末习题汇总》',
  description: '单选题 99 道 + 填空题 86 道',
  questions: [
    {
        "type":  "choice",
        "stem":  "下列发行版中，不是Linux的是（）。",
        "options":  [
                        "Fedora",
                        "Debian",
                        "Windows Vista",
                        "SuSe"
                    ],
        "answerIndex":  2,
        "explanation":  "Windows Vista 是微软的 Windows 系列操作系统，并不使用 Linux 内核；Fedora、Debian、SuSe 都是常见的 Linux 发行版。"
    },
    {
        "type":  "choice",
        "stem":  "下列发行版中，属于Linux的是（）。",
        "options":  [
                        "Ubuntu",
                        "FreeBsd",
                        "Windows 8",
                        "Gnome"
                    ],
        "answerIndex":  0,
        "explanation":  "Ubuntu 是基于 Debian 的 Linux 发行版；FreeBSD 属于 BSD 系统，Windows 8 是微软系统，GNOME 只是桌面环境。"
    },
    {
        "type":  "choice",
        "stem":  "下列发行版中，不是Linux的是（）。",
        "options":  [
                        "Ubuntu",
                        "FreeBsd",
                        "CentOS",
                        "PCLinuxOS"
                    ],
        "answerIndex":  1,
        "explanation":  "FreeBSD 源自 BSD Unix，不是 Linux 发行版；Ubuntu、CentOS 和 PCLinuxOS 都基于 Linux 内核构建。"
    },
    {
        "type":  "choice",
        "stem":  "Linux内核1.0的发布时间是（）。",
        "options":  [
                        "1991",
                        "1993",
                        "1992",
                        "1994"
                    ],
        "answerIndex":  3,
        "explanation":  "Linux 内核 1.0 于 1994 年正式发布；1991 年是 Linus Torvalds 首次公开 Linux 内核源码的年份。"
    },
    {
        "type":  "choice",
        "stem":  "下列关于Linux发行版的描述，正确的是（）。",
        "options":  [
                        "不同的Linux发行版的作者都是Linus Torvalds",
                        "不同的Linux发行版都是同样的，只是名字不一样",
                        "不同Linux发行版都有着不同的风格和特点",
                        "所有的Linux发行版的桌面环境都是GNOME"
                    ],
        "answerIndex":  2,
        "explanation":  "各发行版虽然共用 Linux 内核，但软件包管理、桌面环境和配置方式不同，因此风格和特点各异，作者也并非都是 Linus。"
    },
    {
        "type":  "choice",
        "stem":  "下列（）不是Linux的特点。",
        "options":  [
                        "多任务",
                        "单用户",
                        "设备独立性",
                        "开放性"
                    ],
        "answerIndex":  1,
        "explanation":  "Linux 是多用户、多任务操作系统，允许多个用户同时登录并共享系统资源，所以单用户不是它的特点。"
    },
    {
        "type":  "choice",
        "stem":  "有关GPL的描述错误的是（）",
        "options":  [
                        "GPL主要是保证软件对所有用户来说是自由的",
                        "GPL和软件是否免费无关",
                        "GPL是Linus Torvalds在开发Linux时提出的",
                        "GPL中文意思是通用公共许可证"
                    ],
        "answerIndex":  2,
        "explanation":  "GPL 由 Richard Stallman 领导的自由软件基金会提出，并非 Linus 开发 Linux 时提出；GPL 与软件是否免费无关。"
    },
    {
        "type":  "choice",
        "stem":  "Linux操作系统内核创始人是（）",
        "options":  [
                        "Bill.Gates",
                        "Richard Stallman",
                        "Torvalds",
                        "Dennis M.Ritchie"
                    ],
        "answerIndex":  2,
        "explanation":  "Linux 内核由芬兰人 Linus Torvalds 于 1991 年创建；Richard Stallman 是 GNU 计划的发起人，并非内核创始人。"
    },
    {
        "type":  "choice",
        "stem":  "以下的Linux内核版本中，（）属于稳定版。",
        "options":  [
                        "2.0.36",
                        "2.1.23",
                        "2.3.11",
                        "2.5.0"
                    ],
        "answerIndex":  0,
        "explanation":  "内核版本号第二位为偶数表示稳定版，2.0.36 的次版本号是 0；2.1、2.3、2.5 的次版本号都是奇数，属于开发版。"
    },
    {
        "type":  "choice",
        "stem":  "Linux利用交换分区空间来提供虚拟内存，交换分区的文件系统类型必须是（）",
        "options":  [
                        "ext4",
                        "ext3",
                        "fat",
                        "swap"
                    ],
        "answerIndex":  3,
        "explanation":  "交换分区专门用于提供虚拟内存，其文件系统类型必须是 swap；ext4、ext3 是普通文件系统，fat 主要用于 Windows。"
    },
    {
        "type":  "choice",
        "stem":  "Linux根分区的大小为()比较合适。",
        "options":  [
                        "512KB",
                        "5GB",
                        "1MB",
                        "和内存同样的大小"
                    ],
        "answerIndex":  1,
        "explanation":  "根分区要容纳整个系统和应用软件，通常应分配数 GB 以上空间；512KB 和 1MB 过小，与内存同大也不是根分区的固定要求。"
    },
    {
        "type":  "choice",
        "stem":  "Linux的安装过程中磁盘分区选项不包括()。",
        "options":  [
                        "自动分区",
                        "Disk Druid手工分区",
                        "使用已存在的Windows分区",
                        "使用已存在的Linux分区"
                    ],
        "answerIndex":  2,
        "explanation":  "安装程序通常提供自动分区、Disk Druid 手工分区和使用已有 Linux 分区等选项，不会直接提供使用已有 Windows 分区的选项。"
    },
    {
        "type":  "choice",
        "stem":  "Linux安装界面中不包含()。",
        "options":  [
                        "如果以图形化模式安装或升级Linux，按Enter键",
                        "如果以文本模式安装或升级Linux，输入“Linux text”，然后按Enter键",
                        "用列出的功能键来获取更多的信息",
                        "Setup图标"
                    ],
        "answerIndex":  3,
        "explanation":  "Linux 安装引导界面提供图形模式、文本模式和功能键帮助等入口，界面风格与 Windows 的 Setup 图标不同。"
    },
    {
        "type":  "choice",
        "stem":  "Linux安装时，下面哪种说法不正确()。",
        "options":  [
                        "在安装了Windows的计算机上，可以再安装一个Linux系统",
                        "在安装了Linux的计算机上，可以再安装一个Linux系统",
                        "如果硬盘没有分区，Linux的安装光盘无法启动",
                        "如果硬盘没有分区，Linux会先分区，再安装"
                    ],
        "answerIndex":  2,
        "explanation":  "安装光盘可以自行引导并对未分区的硬盘进行分区，因此硬盘没有分区并不会导致安装光盘无法启动。"
    },
    {
        "type":  "choice",
        "stem":  "Linux安装时，下面哪种说法不正确()。",
        "options":  [
                        "在进入Windows之后，放入Linux光盘，并等待其自动安装",
                        "重新启动计算机，将光盘放入，并设置成光盘启动",
                        "安装时，在分区的时候如果选择清空整个硬盘，则硬盘上原有分区会消失",
                        "安装完成后，grub可以识别大多数操作系统并将其加入启动选择列表"
                    ],
        "answerIndex":  0,
        "explanation":  "Linux 安装光盘不能从正在运行的 Windows 中自动启动安装，必须重启计算机并设置光盘引导后进入安装程序。"
    },
    {
        "type":  "choice",
        "stem":  "下列关于GRUB的描述，不正确的是()。",
        "options":  [
                        "GRUB不能引导Windows操作系统",
                        "GRUB可以引导Windows操作系统",
                        "GRUB的系统选择菜单在配置文件/boot/grub/menu.lst里面可以更改",
                        "GRUB的系统选择菜单里面可以有多个操作系统选项"
                    ],
        "answerIndex":  0,
        "explanation":  "GRUB 不仅能引导 Linux，也能引导 Windows 等其他操作系统，因此不能引导 Windows 的说法不正确。"
    },
    {
        "type":  "choice",
        "stem":  "通常Linux的安装至少需要两个分区，分别是()。",
        "options":  [
                        "/和/root",
                        "/root和/home",
                        "/home和/usr",
                        "根分区和交换分区"
                    ],
        "answerIndex":  3,
        "explanation":  "Linux 至少需要根分区来存放系统文件，还需要交换分区来提供虚拟内存，二者是最基本的两个分区。"
    },
    {
        "type":  "choice",
        "stem":  "若一台计算机的内存为128MB，则交换分区的大小推荐是()。",
        "options":  [
                        "64MB",
                        "128MB",
                        "256MB",
                        "512MB"
                    ],
        "answerIndex":  2,
        "explanation":  "传统安装建议交换分区约为物理内存的 1 至 2 倍，128MB 内存的机器推荐使用 256MB 交换分区。"
    },
    {
        "type":  "choice",
        "stem":  "重新启动Linux系统应使用()命令实现。",
        "options":  [
                        "reboot",
                        "poweroff",
                        "init 0",
                        "restart"
                    ],
        "answerIndex":  0,
        "explanation":  "reboot 命令专门用于重新启动系统；poweroff、halt 和 init 0 都用于关机，restart 不是标准 Linux 命令。"
    },
    {
        "type":  "choice",
        "stem":  "关闭Linux系统（不重启）可使用命令()。",
        "options":  [
                        "Ctrl+Alt+Del",
                        "halt",
                        "shutdown-r now",
                        "reboot"
                    ],
        "answerIndex":  1,
        "explanation":  "halt 命令用于关闭系统而不重新启动；Ctrl+Alt+Del 通常触发重启，shutdown -r 和 reboot 也都是重启命令。"
    },
    {
        "type":  "choice",
        "stem":  "设用户someone当前所在目录为/usr/local，输入cd命令后，用户当前所在目录为（）。",
        "options":  [
                        "/home",
                        "/root",
                        "/home/someone",
                        "/usr/local"
                    ],
        "answerIndex":  2,
        "explanation":  "普通用户执行不带参数的 cd 命令会回到自己的家目录，someone 的家目录是 /home/someone。"
    },
    {
        "type":  "choice",
        "stem":  "设超级用户root当前所在目录为/usr/local,键入cd命令后,用户当前所在目录为（）。",
        "options":  [
                        "/home",
                        "/root",
                        "/home/root",
                        "/usr/local"
                    ],
        "answerIndex":  1,
        "explanation":  "root 用户的家目录是 /root，因此不带参数的 cd 命令会把 root 切换到 /root。"
    },
    {
        "type":  "choice",
        "stem":  "在使用mkdir命令创建新的目录时，在其父目录不存在时先创建父目录的选项是（）。",
        "options":  [
                        "-m",
                        "-d",
                        "-f",
                        "-p"
                    ],
        "answerIndex":  3,
        "explanation":  "mkdir 的 -p 选项可以递归创建目录，父目录不存在时会先自动创建所需的父目录。"
    },
    {
        "type":  "choice",
        "stem":  "建立一个新文件可以使用的命令为（）。",
        "options":  [
                        "chmod",
                        "more",
                        "cp",
                        "touch"
                    ],
        "answerIndex":  3,
        "explanation":  "touch 可以创建空文件或更新文件时间戳；chmod 用于修改权限，more 用于查看文件，cp 用于复制文件。"
    },
    {
        "type":  "choice",
        "stem":  "Linux系统中切换目录使用的命令是（）。",
        "options":  [
                        "pwd",
                        "ls",
                        "cp",
                        "cd"
                    ],
        "answerIndex":  3,
        "explanation":  "cd 命令用于切换当前工作目录；pwd 显示当前目录，ls 列出目录内容，cp 复制文件。"
    },
    {
        "type":  "choice",
        "stem":  "怎样显示当前目录（）。",
        "options":  [
                        "pwd",
                        "cd",
                        "who",
                        "ls"
                    ],
        "answerIndex":  0,
        "explanation":  "pwd 用于打印当前工作目录的绝对路径；cd 切换目录，who 显示登录用户，ls 列出目录内容。"
    },
    {
        "type":  "choice",
        "stem":  "删除文件的命令是（）。",
        "options":  [
                        "mkdir",
                        "rm",
                        "mv",
                        "remove"
                    ],
        "answerIndex":  1,
        "explanation":  "rm 用于删除文件或目录；mkdir 创建目录，mv 移动或重命名文件，remove 不是 Linux 的标准命令。"
    },
    {
        "type":  "choice",
        "stem":  "命令行编辑时快捷键Ctrl+E的作用是（）",
        "options":  [
                        "清空至行首",
                        "清空至行尾",
                        "回到行首",
                        "回到行尾"
                    ],
        "answerIndex":  3,
        "explanation":  "Ctrl+E 将光标移动到命令行末尾；Ctrl+A 回到行首，Ctrl+U 删除至行首，Ctrl+K 删除至行尾。"
    },
    {
        "type":  "choice",
        "stem":  "取消本次命令编辑的快捷键是（）",
        "options":  [
                        "Ctrl+C",
                        "Ctrl+L",
                        "Ctrl+U",
                        "Ctrl+K"
                    ],
        "answerIndex":  0,
        "explanation":  "Ctrl+C 向前台进程发送中断信号，可取消当前正在编辑或执行的命令；Ctrl+L 用于清屏。"
    },
    {
        "type":  "choice",
        "stem":  "超级用户的命令提示符为（）",
        "options":  [
                        "$",
                        "#",
                        "?",
                        "@"
                    ],
        "answerIndex":  1,
        "explanation":  "root 超级用户的默认命令提示符是 #，普通用户的提示符是 $，可据此判断当前用户身份。"
    },
    {
        "type":  "choice",
        "stem":  "下列变量名中有效的shell变量名是（）",
        "options":  [
                        "-2-time",
                        "_2$3",
                        "tryst_no_1",
                        "2004file"
                    ],
        "answerIndex":  2,
        "explanation":  "Shell 变量名只能由字母、数字和下划线组成，且不能以数字开头，因此只有 tryst_no_1 符合规则。"
    },
    {
        "type":  "choice",
        "stem":  "通过在变量名前加一个 （） 符合可以引用变量的值",
        "options":  [
                        "~",
                        "#",
                        "$",
                        "\u0026"
                    ],
        "answerIndex":  2,
        "explanation":  "在变量名前加 $ 可以引用变量的值，例如 $PATH；~ 表示家目录，# 是注释符，& 表示后台运行。"
    },
    {
        "type":  "choice",
        "stem":  "shell从环境变量 （） 中查找命令的目录列表。该环境变量中包含有带冒号分隔符的字符串，这些字符串指向包含所使用命令的目录。",
        "options":  [
                        "HOME",
                        "LOGNAME",
                        "PATH",
                        "PWD"
                    ],
        "answerIndex":  2,
        "explanation":  "PATH 环境变量保存以冒号分隔的命令搜索目录列表，Shell 会按其中的目录顺序查找可执行命令。"
    },
    {
        "type":  "choice",
        "stem":  "下面哪个命令是用来定义shell的全局变量（）",
        "options":  [
                        "exportfs",
                        "alias",
                        "exports",
                        "export"
                    ],
        "answerIndex":  3,
        "explanation":  "export 将变量导出为环境变量，使其对子进程可见；alias 定义命令别名，exportfs 用于 NFS 共享。"
    },
    {
        "type":  "choice",
        "stem":  "shell脚本中用来读取文件内各个域的内容并将其赋值给shell变量的命令是（）",
        "options":  [
                        "fold",
                        "join",
                        "tr",
                        "read"
                    ],
        "answerIndex":  3,
        "explanation":  "read 从标准输入读取一行内容，并按域将其赋值给 shell 变量，常用于脚本中读取文件或用户输入。"
    },
    {
        "type":  "choice",
        "stem":  "在vi编辑编辑器里，命令“dd”用来删除当前的（）",
        "options":  [
                        "行",
                        "变量",
                        "字",
                        "字符"
                    ],
        "answerIndex":  0,
        "explanation":  "vi 命令模式下 dd 用于删除光标所在的整行，前面加数字可一次删除多行，删除内容可再用 p 粘贴。"
    },
    {
        "type":  "choice",
        "stem":  "vi中哪条命令是不保存强制退出（）",
        "options":  [
                        ":wq",
                        ":wq!",
                        ":q!",
                        ":quit"
                    ],
        "answerIndex":  2,
        "explanation":  ":q! 表示不保存修改并强制退出 vi；:wq 保存后退出，:wq! 强制保存后退出。"
    },
    {
        "type":  "choice",
        "stem":  "末行模式的标志符号是（）",
        "options":  [
                        ":",
                        ";",
                        "?",
                        "/"
                    ],
        "answerIndex":  0,
        "explanation":  "vi 的末行模式以冒号 : 作为标志，输入命令后按回车执行，如 :wq、:q! 等。"
    },
    {
        "type":  "choice",
        "stem":  "在光标所在行的下面新开一行用哪个命令（）",
        "options":  [
                        "i",
                        "I",
                        "o",
                        "O"
                    ],
        "answerIndex":  2,
        "explanation":  "命令模式下按 o 会在当前行下方新开一行并进入插入模式；按 O 则在上方新开一行。"
    },
    {
        "type":  "choice",
        "stem":  "哪一个不是文本编辑器()",
        "options":  [
                        "vi",
                        "gedit",
                        "gcc",
                        "emacs"
                    ],
        "answerIndex":  2,
        "explanation":  "gcc 是 GNU C 编译器，不属于文本编辑器；vi、gedit 和 emacs 都可以用来编辑文本。"
    },
    {
        "type":  "choice",
        "stem":  "增加一个用户使用的命令是（）。",
        "options":  [
                        "useradd",
                        "usermod",
                        "addaccount",
                        "groupadd"
                    ],
        "answerIndex":  0,
        "explanation":  "useradd 用于创建新用户；usermod 修改用户属性，groupadd 创建组，addaccount 不是标准命令。"
    },
    {
        "type":  "choice",
        "stem":  "Linux中权限最大的账户是（）。",
        "options":  [
                        "admin",
                        "root",
                        "guest",
                        "super"
                    ],
        "answerIndex":  1,
        "explanation":  "root 是 Linux 的超级用户，UID 为 0，拥有系统的最高权限，可以管理所有文件和进程。"
    },
    {
        "type":  "choice",
        "stem":  "创建一个普通新用户之后，该用户的家目录在（）目录内。",
        "options":  [
                        "/home",
                        "/root",
                        "/share",
                        "/usr"
                    ],
        "answerIndex":  0,
        "explanation":  "新建普通用户时，系统默认在 /home 目录下创建与用户名相同的家目录，如 /home/tom。"
    },
    {
        "type":  "choice",
        "stem":  "如果使用一个普通账户telnet远程登录到Linux系统中，如何改变身份以root权限管理系统（）。",
        "options":  [
                        "chusr",
                        "chgrp",
                        "chmod",
                        "su"
                    ],
        "answerIndex":  3,
        "explanation":  "su 命令用于切换用户身份，普通用户输入 root 密码后即可临时获得 root 权限。"
    },
    {
        "type":  "choice",
        "stem":  "（）目录是存放用户密码信息的地方。",
        "options":  [
                        "/etc",
                        "/vat",
                        "/dev",
                        "/boot"
                    ],
        "answerIndex":  0,
        "explanation":  "用户密码信息保存在 /etc 目录下的 passwd 和 shadow 文件中；/var 存放可变数据，/dev 存放设备文件。"
    },
    {
        "type":  "choice",
        "stem":  "下面（）可以删除一个用户并同时删除用户的主目录",
        "options":  [
                        "rmusr -r",
                        "deluser -r",
                        "userdel -r",
                        "usermgr -r"
                    ],
        "answerIndex":  2,
        "explanation":  "userdel -r 在删除用户的同时删除其家目录和邮件目录；其他几个选项都不是标准命令。"
    },
    {
        "type":  "choice",
        "stem":  "在/etc/group中有一行student::600:z3,l4,w5，有（）用户在student组里",
        "options":  [
                        "3",
                        "4",
                        "5",
                        "不知道"
                    ],
        "answerIndex":  0,
        "explanation":  "/etc/group 中组记录的最后一个字段是成员列表，z3、l4、w5 三个用户属于 student 组。"
    },
    {
        "type":  "choice",
        "stem":  "使用useradd命令指定用户的主目录需要（）参数",
        "options":  [
                        "-g",
                        "-d",
                        "-u",
                        "-s"
                    ],
        "answerIndex":  1,
        "explanation":  "useradd 的 -d 选项用于指定用户主目录；-g 指定主组，-u 指定 UID，-s 指定登录 shell。"
    },
    {
        "type":  "choice",
        "stem":  "临时禁止user02用户登录系统，可以采用（）方法。",
        "options":  [
                        "修改user02用户的登录shell环境",
                        "删除user02用户的主目录",
                        "修改user02用户的账号到期日期",
                        "文件/etc/passwd中用户名 user02的一行前加#【原作答】A（错误）"
                    ],
        "answerIndex":  3,
        "explanation":  "在 /etc/passwd 中给该用户记录前加 # 后，系统不再把它当作有效账户识别，从而临时禁止登录，恢复时去掉 # 即可。"
    },
    {
        "type":  "choice",
        "stem":  "下面关于passwd命令的说法中，不正确的选项是（）",
        "options":  [
                        "普通用户可以利用passwd命令修改自己的密码",
                        "超级用户可以利用passwd命令修改自己和其他用户的密码",
                        "普通用户不可以利用passwd命令修改其他用户的密码",
                        "普通用户可以利用passwd命令修改自己和其他用户的密码"
                    ],
        "answerIndex":  3,
        "explanation":  "普通用户只能用 passwd 修改自己的密码，不能修改其他用户的密码；超级用户则可以修改所有用户的密码。"
    },
    {
        "type":  "choice",
        "stem":  "所有的Linux文件和目录都具有拥有权和许可权，现在我们有一名为fido的文件，并用chmod 551 fido 对其进行许可权的修改，我们用 ls -al查看到如下的几个文件许可权信息，问（）的许可权是fido文件的。",
        "options":  [
                        "-rwxr-xr-x",
                        "-rwxr--r--",
                        "-r--r--r--",
                        "-r-xr-x--x"
                    ],
        "answerIndex":  3,
        "explanation":  "chmod 551 表示所有者 r-x、同组 r-x、其他用户 --x，对应文件权限就是 -r-xr-x--x。"
    },
    {
        "type":  "choice",
        "stem":  "Linux文件系统的目录结构是一棵倒挂的树，文件都按其作用分门别类地放在相关的目录中。现有一个外部设备文件，我们应该将其放在（）目录中。",
        "options":  [
                        "/bin",
                        "/etc",
                        "/dev",
                        "lib"
                    ],
        "answerIndex":  2,
        "explanation":  "外部设备文件统一存放在 /dev 目录；/bin 存放命令，/etc 存放配置，/lib 存放库文件。"
    },
    {
        "type":  "choice",
        "stem":  "用命令ls -al显示出文件ff的描述如下所示： -rwxr-xr--1 root root 599 Cec 10 17:12 ff 由此可知文件ff的类型为（）。",
        "options":  [
                        "普通文件",
                        "硬链接",
                        "目录",
                        "符号链接"
                    ],
        "answerIndex":  0,
        "explanation":  "ls -l 输出行的第一个字符为 - 表示普通文件；d 表示目录，l 表示符号链接，b 和 c 表示设备文件。"
    },
    {
        "type":  "choice",
        "stem":  "字符设备文件类型的标志是（）。",
        "options":  [
                        "p",
                        "c",
                        "s",
                        "l"
                    ],
        "answerIndex":  1,
        "explanation":  "字符设备文件的类型标志是 c，如终端和串口设备；p 表示管道，s 表示套接字，l 表示符号链接。"
    },
    {
        "type":  "choice",
        "stem":  "下列关于链接描述，错误的是（）。",
        "options":  [
                        "硬链接就是让链接文件的i节点号指向被链接文件的i节点",
                        "硬链接和符号链接都是产生一个新的i节点",
                        "链接分为硬链接和符号链接",
                        "硬链接不能链接目录文件"
                    ],
        "answerIndex":  1,
        "explanation":  "硬链接与被链接文件共用同一个 i 节点，不会产生新的 i 节点；只有符号链接才会创建新的 i 节点。"
    },
    {
        "type":  "choice",
        "stem":  "Linux文件权限中保存了（）信息。",
        "options":  [
                        "文件所有者的权限",
                        "文件所有者所在组的权限",
                        "其他用户的权限",
                        "以上都包括"
                    ],
        "answerIndex":  3,
        "explanation":  "Linux 文件权限位分为所有者、所属组和其他用户三组，涵盖这三类主体各自的读、写、执行权限。"
    },
    {
        "type":  "choice",
        "stem":  "某文件的组外成员的权限为只读；所有者有全部权限；组内的权限为读与写，则该文件的权限为（）。",
        "options":  [
                        "467",
                        "674",
                        "476",
                        "764"
                    ],
        "answerIndex":  3,
        "explanation":  "权限 764 表示所有者 rwx（7）、同组 rw-（6）、其他用户 r--（4），正好符合题目描述。"
    },
    {
        "type":  "choice",
        "stem":  "系统中有用户user1和user2，同属于users组。在user1用户目录下有一文件file1，它拥有644的权限，如果user2用户想修改user1用户目录下的file1文件，应拥有（）权限。",
        "options":  [
                        "744",
                        "664",
                        "646",
                        "746"
                    ],
        "answerIndex":  1,
        "explanation":  "user2 与 user1 同属 users 组，组权限需要读写即 6；所有者 6、其他用户 4，所以文件权限应改为 664。"
    },
    {
        "type":  "choice",
        "stem":  "文件exer1的访问权限为 rw-r--r--，现要增加所有用户的执行权限和同组用户的写权限，下列命令正确的是（）。",
        "options":  [
                        "chmod a+x,g+w exer1",
                        "chmod 765 exer1",
                        "chmod o+x exer1",
                        "chmod g+w exer1"
                    ],
        "answerIndex":  0,
        "explanation":  "a+x 为所有用户增加执行权限，g+w 为同组用户增加写权限，逗号可组合多个权限操作，故选 A。"
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限为-rwxr--r--，那么该文件的权限号码为（）。",
        "options":  [
                        "755",
                        "744",
                        "700",
                        "711【原作答】D（错误）"
                    ],
        "answerIndex":  1,
        "explanation":  "文件 -rwxr--r-- 表示所有者 rwx、同组 r--、其他用户 r--，对应权限数字 744。"
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限为-rwxrwxrwx，那么该文件的权限号码为（）。",
        "options":  [
                        "755",
                        "744",
                        "700",
                        "777"
                    ],
        "answerIndex":  3,
        "explanation":  "-rwxrwxrwx 表示所有者、同组和其他用户都拥有读、写、执行权限，对应权限数字 777。"
    },
    {
        "type":  "choice",
        "stem":  "一个文件的权限号码为741，那么该文件的权限为（）。",
        "options":  [
                        "-rwxrwxrwx",
                        "-rwxr---x",
                        "-rwxrw---x",
                        "-rwxr---w-"
                    ],
        "answerIndex":  1,
        "explanation":  "权限 741 表示所有者 7（rwx）、同组 4（r--）、其他用户 1（--x），即 -rwxr---x。"
    },
    {
        "type":  "choice",
        "stem":  "用ls -al命令列出下面的文件列表，（）文件是符号链接文件。",
        "options":  [
                        "-rw-rw-rw- 2 hel users 56 Sep 09 11:05 hello",
                        "-rwxrwxrwx 2 hel users 56 Sep 09 11:05 goodbye",
                        "drwxr--r-- 1 hel users 1024 Sep 10 08:10 zhang",
                        "lrwxr--r-- 1 hel users 2024 Sep 12 08:12 cheng"
                    ],
        "answerIndex":  3,
        "explanation":  "文件列表第一个字符为 l 表示符号链接，如 lrwxr--r--；- 表示普通文件，d 表示目录。"
    },
    {
        "type":  "choice",
        "stem":  "要在系统启动时自动挂载一个特定的分区，应该编辑下面哪个文件？ （）",
        "options":  [
                        "/etc/mount",
                        "/etc/fstab",
                        "/etc/filesystem",
                        "/etc/mtab"
                    ],
        "answerIndex":  1,
        "explanation":  "/etc/fstab 记录开机时需要自动挂载的文件系统信息；/etc/mtab 保存的是当前已挂载文件系统的记录。"
    },
    {
        "type":  "choice",
        "stem":  "假定kernel支持vfat分区，下面哪一个操作是将/dev/hda1，一个Windows分区加载到/win目录？ （）",
        "options":  [
                        "mount -t windows /win /dev/hda1",
                        "mount -fs=msdos /dev/hda1 /win",
                        "mount -s win /dev/hda1 /win",
                        "mount –t vfat /dev/hda1 /win"
                    ],
        "answerIndex":  3,
        "explanation":  "mount 使用 -t vfat 指定文件系统类型，命令格式为设备在前、挂载点在后，即 mount -t vfat /dev/hda1 /win。"
    },
    {
        "type":  "choice",
        "stem":  "请选择关于/etc/fstab的正确描述 （）",
        "options":  [
                        "启动系统后，由系统自动产生",
                        "用于管理文件系统信息",
                        "用于设置命名规则，是否使用可以用TAB来命名一个文件",
                        "保存硬件信息"
                    ],
        "answerIndex":  1,
        "explanation":  "/etc/fstab 是文件系统表，用于管理开机自动挂载的文件系统信息，并不是系统启动后自动生成的。"
    },
    {
        "type":  "choice",
        "stem":  "存放Linux基本命令的目录是什么？ （）",
        "options":  [
                        "/bin",
                        "/tmp",
                        "/lib",
                        "/root"
                    ],
        "answerIndex":  0,
        "explanation":  "/bin 存放普通用户和系统都可使用的基本命令；/tmp 存临时文件，/lib 存库文件，/root 是 root 的家目录。"
    },
    {
        "type":  "choice",
        "stem":  "对于普通用户创建的新目录，哪个是缺省的访问权限？ （）",
        "options":  [
                        "rwxr-xr-x",
                        "rw-rwxrw-",
                        "rwxrw-rw-",
                        "rwxrwxrw-【原作答】D（错误）"
                    ],
        "answerIndex":  0,
        "explanation":  "普通用户新建目录的默认权限是 777，受默认 umask 022 影响后变为 755，即 rwxr-xr-x。"
    },
    {
        "type":  "choice",
        "stem":  "在一个新分区上建立文件系统应该使用命令 （）",
        "options":  [
                        "fdisk",
                        "makefs",
                        "mkfs",
                        "format"
                    ],
        "answerIndex":  2,
        "explanation":  "mkfs 用于在分区上创建文件系统；fdisk 负责磁盘分区，format 不是 Linux 的标准命令。"
    },
    {
        "type":  "choice",
        "stem":  "分区类型的ID为82，具体表示哪种文件系统？ （）",
        "options":  [
                        "ext2",
                        "ntfs",
                        "swap",
                        "fat"
                    ],
        "answerIndex":  2,
        "explanation":  "在 fdisk 的分区类型代码中，82 表示 Linux swap 交换分区，83 通常表示 Linux 普通分区。"
    },
    {
        "type":  "choice",
        "stem":  "ssh的端口号是 ()",
        "options":  [
                        "22",
                        "23",
                        "67",
                        "69"
                    ],
        "answerIndex":  0,
        "explanation":  "SSH 默认使用 TCP 22 端口；23 是 Telnet，67 是 DHCP，69 是 TFTP。"
    },
    {
        "type":  "choice",
        "stem":  "telnet的端口号是 ()",
        "options":  [
                        "22",
                        "23",
                        "67",
                        "69"
                    ],
        "answerIndex":  1,
        "explanation":  "Telnet 默认使用 TCP 23 端口；22 是 SSH，67 是 DHCP，69 是 TFTP。"
    },
    {
        "type":  "choice",
        "stem":  "在Linux下ping命令用来 ()",
        "options":  [
                        "显示文件大小",
                        "测试网络是否可达",
                        "显示操作系统版本",
                        "实现路由跟踪"
                    ],
        "answerIndex":  1,
        "explanation":  "ping 通过发送 ICMP 回显请求来测试主机之间的网络是否可达；路由跟踪应使用 traceroute。"
    },
    {
        "type":  "choice",
        "stem":  "在Linux下主机通过局域网接入互联网需要配置 ()",
        "options":  [
                        "ip地址与子网掩码",
                        "网关",
                        "DNS服务器",
                        "以上选项都是"
                    ],
        "answerIndex":  3,
        "explanation":  "主机接入互联网需要配置 IP 地址与子网掩码、默认网关和 DNS 服务器，三者缺一不可。"
    },
    {
        "type":  "choice",
        "stem":  "下列提法中，不属于ifconfig命令作用范围的是 ()",
        "options":  [
                        "配置本地回环地址",
                        "配置网卡的IP地址",
                        "激活网络适配器",
                        "加载网卡到内核中"
                    ],
        "answerIndex":  3,
        "explanation":  "ifconfig 可以配置地址和激活接口，但不能把网卡驱动加载到内核，加载工作由 modprobe 等命令完成。"
    },
    {
        "type":  "choice",
        "stem":  "下列文件中，包含了主机名到IP地址的映射关系的文件是 ()",
        "options":  [
                        "/etc/HOSTNAME",
                        "/etc/hosts",
                        "/etc/resolv.conf",
                        "/etc/networks"
                    ],
        "answerIndex":  1,
        "explanation":  "/etc/hosts 保存主机名与 IP 地址的静态映射；/etc/resolv.conf 配置 DNS，/etc/HOSTNAME 保存主机名。"
    },
    {
        "type":  "choice",
        "stem":  "当我们与某远程网络连接不上时，就需要跟踪路由查看，以便了解在网络的什么位置出现了问题，满足该目的的命令是 ()",
        "options":  [
                        "ping",
                        "ifconfig",
                        "traceroute",
                        "netstat"
                    ],
        "answerIndex":  2,
        "explanation":  "traceroute 逐跳显示数据包到达目标经过的路由，便于判断网络在哪个位置出现问题。"
    },
    {
        "type":  "choice",
        "stem":  "实现从IP地址到以太网MAC地址转换的命令为 ()",
        "options":  [
                        "ping",
                        "ifconfig",
                        "arp",
                        "traceroute"
                    ],
        "answerIndex":  2,
        "explanation":  "arp 命令用于查看和修改 ARP 缓存，实现 IP 地址到以太网 MAC 地址的转换。"
    },
    {
        "type":  "choice",
        "stem":  "局域网的网络地址192.168.1.0/24，局域网连接其它网络的网关地址是192.168.1.1。主机192.168.1.20访问172.16.1.0/24网络时，其路由设置正确的是 ()",
        "options":  [
                        "route add -net 192.168.1.0 gw 192.168.1.1 netmask 255.255.255.0",
                        "route add -net 172.16.1.0 gw 192.168.1.1 netmask 255.255.255.0",
                        "route add -net 172.16.1.0 gw 172.16.1.1 netmask 255.255.255.0",
                        "route add default 192.168.1.0 netmask 172.168.1.1"
                    ],
        "answerIndex":  1,
        "explanation":  "访问 172.16.1.0/24 需要添加目标网络路由，下一跳是本地网关 192.168.1.1，掩码为 255.255.255.0。"
    },
    {
        "type":  "choice",
        "stem":  "在Linux中，一般用 () 命令来查看网络接口的状态 ()",
        "options":  [
                        "ping",
                        "ipconfig",
                        "winipcfg",
                        "ifconfig"
                    ],
        "answerIndex":  3,
        "explanation":  "ifconfig 用于查看和配置网络接口状态；ipconfig 和 winipcfg 是 Windows 命令，ping 用于连通性测试。"
    },
    {
        "type":  "choice",
        "stem":  "如果忘记了 ls 命令的用法，可以采用（）命令获得帮助。",
        "options":  [
                        "? ls",
                        "help ls",
                        "man ls",
                        "get ls"
                    ],
        "answerIndex":  2,
        "explanation":  "man 用于查看命令的手册页，man ls 可以显示 ls 命令的语法、选项和用法说明。"
    },
    {
        "type":  "choice",
        "stem":  "如果当前目录是 /home/sea/china，那么“china”的父目录是哪个目录？",
        "options":  [
                        "/home/sea",
                        "/home",
                        "/",
                        "/seas"
                    ],
        "answerIndex":  0,
        "explanation":  "路径 /home/sea/china 中，china 是 sea 目录下的子目录，其父目录为 /home/sea。"
    },
    {
        "type":  "choice",
        "stem":  "用 ls -al 命令列出下面的文件列表，哪个文件是符号链接文件？",
        "options":  [
                        "-rw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 hello",
                        "-rw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 goodbye",
                        "drwx- - - - - - - - 2 hel-s users 56 Sep 09 11:05 zhang",
                        "lrw- - - - - - - - 2 hel-s users 56 Sep 09 11:05 cheng"
                    ],
        "answerIndex":  3,
        "explanation":  "文件列表第一个字符为 l 表示符号链接文件，例如 lrwxr-xr-x；d 表示目录，- 表示普通文件。"
    },
    {
        "type":  "choice",
        "stem":  "要查看当前所在的目录，应使用的命令是（）。",
        "options":  [
                        "pwd",
                        "ls",
                        "ls -l",
                        "ls -A"
                    ],
        "answerIndex":  0,
        "explanation":  "pwd 用于显示当前所在目录的绝对路径；ls 及其选项用于列出目录中的文件和子目录。"
    },
    {
        "type":  "choice",
        "stem":  "用长格式形式使用 ls 命令列出当前目录下的文件和目录，命令是（）。",
        "options":  [
                        "ls -a",
                        "ls -A",
                        "cd",
                        "ls -l"
                    ],
        "answerIndex":  3,
        "explanation":  "ls -l 以长格式列出文件详细信息，包括权限、链接数、所有者、大小和修改时间。"
    },
    {
        "type":  "choice",
        "stem":  "在当前目录下，创建测试目录 test 的命令是（）。",
        "options":  [
                        "touch test",
                        "rmdir test",
                        "mkdir test",
                        "rm test"
                    ],
        "answerIndex":  2,
        "explanation":  "mkdir test 在当前目录下创建名为 test 的目录；touch 创建文件，rmdir 和 rm 用于删除。"
    },
    {
        "type":  "choice",
        "stem":  "在当前目录创建一个新的空文件 newfile，命令是（）。",
        "options":  [
                        "mkdir newfiel",
                        "touch newfile",
                        "rmdir newfile",
                        "rm newfile"
                    ],
        "answerIndex":  1,
        "explanation":  "touch newfile 可以创建一个新的空文件；mkdir 创建目录，rmdir 和 rm 用于删除。"
    },
    {
        "type":  "choice",
        "stem":  "利用 cp 命令复制系统文件 /etc/profile 到当前目录下，命令是（）。",
        "options":  [
                        "# cp /etc/profile /",
                        "# cp /etc/profile ./",
                        "# cp / /etc/profile",
                        "# cp ./ /etc/profile"
                    ],
        "answerIndex":  1,
        "explanation":  "cp /etc/profile ./ 将 /etc/profile 复制到当前目录，./ 表示当前目录，文件名保持不变。"
    },
    {
        "type":  "choice",
        "stem":  "复制文件 profile 到一个新文件 profile.bak，作为备份，命令是（）。",
        "options":  [
                        "cp profile profile.bak",
                        "cp profile1.bak profile",
                        "mv profile profile.bak",
                        "mv profile.bak profile"
                    ],
        "answerIndex":  0,
        "explanation":  "cp profile profile.bak 把 profile 复制为 profile.bak，原文件仍然保留，从而实现备份。"
    },
    {
        "type":  "choice",
        "stem":  "删除 test 子目录下的所有文件，命令是（）。",
        "options":  [
                        "# rm -rf test",
                        "# rmdir test",
                        "# rmdir -r test",
                        "# mkdir -r test"
                    ],
        "answerIndex":  0,
        "explanation":  "rm -rf test 递归强制删除 test 目录及其下的所有文件；rmdir 只能删除空目录。"
    },
    {
        "type":  "choice",
        "stem":  "用 less 命令分屏查看文件 profile 的内容，命令是（）。",
        "options":  [
                        "# less profile",
                        "# profile less",
                        "# more profile",
                        "# profile more"
                    ],
        "answerIndex":  0,
        "explanation":  "less profile 可以分屏查看文件内容并支持前后翻页；more 只能向后翻页，功能不如 less 灵活。"
    },
    {
        "type":  "choice",
        "stem":  "Linux 文件系统的目录结构是一棵倒挂的树，文件都按其作用分门别类地存放在相关的目录中。现在有一个外部设备文件，我们应该将其放在（）目录中。",
        "options":  [
                        "/bin",
                        "/etc",
                        "/dev",
                        "lib"
                    ],
        "answerIndex":  2,
        "explanation":  "设备文件统一存放在 /dev 目录；/bin、/etc、/lib 分别存放命令、配置文件和库文件。"
    },
    {
        "type":  "choice",
        "stem":  "请选择关于 /etc/fstab 的正确描述（）。",
        "options":  [
                        "启动系统后，由系统自动产生",
                        "用于管理文件系统信息",
                        "用于设置命名规则，是否使用可以用 TAB 来命名文件",
                        "保存硬件信息"
                    ],
        "answerIndex":  1,
        "explanation":  "/etc/fstab 用于管理文件系统挂载信息，记录开机时需要自动挂载的分区及挂载选项。"
    },
    {
        "type":  "choice",
        "stem":  "假定 Kernel 支持 vfat 分区，下面哪个操作是将 /dev/hda1（一个 Windows 分区）加载至 /win 目录？",
        "options":  [
                        "mount -t windows /win /dev/hda1",
                        "mount -fs=msdos /dev/hda1 /win",
                        "mount -s win /dev/hda1 /win",
                        "mount -t vfat /dev/hda1 /win"
                    ],
        "answerIndex":  3,
        "explanation":  "mount -t vfat /dev/hda1 /win 指定 vfat 类型，把 Windows 分区 /dev/hda1 挂载到 /win 目录。"
    },
    {
        "type":  "choice",
        "stem":  "哪个目录存放用户密码信息？",
        "options":  [
                        "/etc",
                        "/var",
                        "/dev",
                        "/boot"
                    ],
        "answerIndex":  0,
        "explanation":  "用户密码信息保存在 /etc/passwd 和 /etc/shadow 中，这两个文件都位于 /etc 目录。"
    },
    {
        "type":  "choice",
        "stem":  "用户登录系统后首先进入下列哪个目录？",
        "options":  [
                        "/home",
                        "/root 的主目录",
                        "/usr",
                        "用户自己的根目录【原作答】A（错误）"
                    ],
        "answerIndex":  3,
        "explanation":  "用户登录后首先进入自己的家目录，普通用户是 /home/用户名，root 用户是 /root。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪个参数可以删除一个用户并同时删除用户的主目录？",
        "options":  [
                        "rmusr -r",
                        "deluser -r",
                        "userdel -r",
                        "usermgr -r"
                    ],
        "answerIndex":  2,
        "explanation":  "userdel -r 删除用户的同时删除其主目录；其他几个选项都不是标准的用户管理命令。"
    },
    {
        "type":  "choice",
        "stem":  "系统管理员应该采用哪些安全措施？",
        "options":  [
                        "把 root 密码告诉每一位用户",
                        "设置 Telnet 服务来提供远程系统维护",
                        "经常检测账户数量、内存信息和磁盘信息",
                        "当员工辞职后，立刻删除该用户账户"
                    ],
        "answerIndex":  2,
        "explanation":  "管理员应经常检测账户数量、内存和磁盘信息，以便及时发现异常；泄露 root 密码或使用 Telnet 都不安全。"
    },
    {
        "type":  "choice",
        "stem":  "下列哪个命令可以用来检测用户 lisa 的信息？",
        "options":  [
                        "finger lisa",
                        "grep lisa /etc/password",
                        "find lisa /etc/password",
                        "who lisa"
                    ],
        "answerIndex":  0,
        "explanation":  "finger lisa 可以查询用户 lisa 的登录信息；/etc/passwd 才是密码文件，who 也不支持指定用户查询。"
    },
    {
        "type":  "fill",
        "stem":  "Linux一般有3个主要部分：____、命令解释层（Shell或其他操作环境）、实用工具。",
        "answers":  [
                        [
                            "内核"
                        ]
                    ],
        "explanation":  "Linux 主要由内核、命令解释层（Shell）和实用工具三部分组成，内核负责管理硬件和系统资源。"
    },
    {
        "type":  "fill",
        "stem":  "Linux默认的系统管理员账号是____。",
        "answers":  [
                        [
                            "root"
                        ]
                    ],
        "explanation":  "Linux 默认的系统管理员账号是 root，其 UID 为 0，拥有管理整个系统的最高权限。"
    },
    {
        "type":  "fill",
        "stem":  "Linux内核的源代码主要用____语言编写，只有部分与驱动相关的用汇编语言编写。",
        "answers":  [
                        [
                            "C",
                            "C语言"
                        ]
                    ],
        "explanation":  "Linux 内核源代码主要用 C 语言编写，只有少量与硬件驱动密切相关的部分使用汇编语言。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种：____和发行版",
        "answers":  [
                        [
                            "内核版"
                        ]
                    ],
        "explanation":  "Linux 版本号分为内核版和发行版，前者由内核小组维护，后者由各发行组织自行制定。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种：内核版和____",
        "answers":  [
                        [
                            "发行版"
                        ]
                    ],
        "explanation":  "Linux 版本号分为内核版和发行版，发行版是各公司或组织根据自身需要发布的版本。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种，____是指在Linus领导下的内核小组开发维护的系统内核的版本号",
        "answers":  [
                        [
                            "内核版"
                        ]
                    ],
        "explanation":  "内核版是指由 Linus Torvalds 领导的内核小组开发维护的系统内核版本号，与发行版相区别。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的版本号分为两种，____是指是一些组织和公司根据自己发行版的不同而自定的版本号",
        "answers":  [
                        [
                            "发行版"
                        ]
                    ],
        "explanation":  "发行版是各组织和公司根据自身发行需要自行制定并发布的版本号，与由内核小组维护的内核版不同。"
    },
    {
        "type":  "fill",
        "stem":  "Linux内核版本的版本号格式通常为\"____.次版本号.修正号\"",
        "answers":  [
                        [
                            "主版本号"
                        ]
                    ],
        "explanation":  "Linux 内核版本号通常采用主版本号.次版本号.修正号的格式，例如 2.6.18，其中第一段是主版本号。"
    },
    {
        "type":  "fill",
        "stem":  "次版本有稳定版本和测试版本，当次版本为偶数表示____版本",
        "answers":  [
                        [
                            "稳定"
                        ]
                    ],
        "explanation":  "内核次版本号为偶数时表示稳定版，为奇数时表示开发测试版，这是传统的内核版本约定。"
    },
    {
        "type":  "fill",
        "stem":  "次版本有稳定版本和测试版本，当次版本为奇数表示____版本",
        "answers":  [
                        [
                            "测试"
                        ]
                    ],
        "explanation":  "内核次版本号为奇数时表示测试版或开发版，为偶数时表示稳定版，可据此判断版本性质。"
    },
    {
        "type":  "fill",
        "stem":  "安装Linux最少需要两个分区，分别是____分区和根分区。",
        "answers":  [
                        [
                            "swap(交换)",
                            "swap",
                            "交换"
                        ]
                    ],
        "explanation":  "安装 Linux 至少需要 swap（交换）分区和根分区，交换分区用于提供虚拟内存。"
    },
    {
        "type":  "fill",
        "stem":  "安装Linux最少需要两个分区，分别是swap(交换)分区和____分区。",
        "answers":  [
                        [
                            "根"
                        ]
                    ],
        "explanation":  "安装 Linux 至少需要交换分区和根分区，根分区挂载在 / 下，用于存放系统文件。"
    },
    {
        "type":  "fill",
        "stem":  "目前常用的硬盘主要有两大类：IDE接口硬盘和____接口硬盘",
        "answers":  [
                        [
                            "SCSI"
                        ]
                    ],
        "explanation":  "目前常用的硬盘主要有 IDE 接口和 SCSI 接口两大类，SCSI 还包括 SAS 等衍生类型。"
    },
    {
        "type":  "fill",
        "stem":  "IDE0接口上的主盘的设备文件为/dev/____",
        "answers":  [
                        [
                            "hda"
                        ]
                    ],
        "explanation":  "IDE0 接口上的主盘设备文件为 /dev/hda，同一接口的从盘为 /dev/hdb。"
    },
    {
        "type":  "fill",
        "stem":  "SCSI接口上的主盘的设备文件为/dev/____",
        "answers":  [
                        [
                            "sda"
                        ]
                    ],
        "explanation":  "SCSI 接口上的第一块硬盘设备文件为 /dev/sda，后续硬盘依次为 /dev/sdb、/dev/sdc。"
    },
    {
        "type":  "fill",
        "stem":  "IDE接口上主盘的第1个主分区的设备文件为/dev/____",
        "answers":  [
                        [
                            "hda1"
                        ]
                    ],
        "explanation":  "IDE 主盘 hda 的第 1 个主分区编号为 1，因此设备文件是 /dev/hda1。"
    },
    {
        "type":  "fill",
        "stem":  "/dev目录下“hd”打头的设备是____接口硬盘，“sd”打头的设备是SCSI接口硬盘",
        "answers":  [
                        [
                            "IDE"
                        ]
                    ],
        "explanation":  "/dev 目录下以 hd 开头的设备名表示 IDE 接口硬盘，以 sd 开头的表示 SCSI 接口硬盘。"
    },
    {
        "type":  "fill",
        "stem":  "/dev目录下“hd”打头的设备是IDE接口硬盘，“sd”打头的设备是____接口硬盘",
        "answers":  [
                        [
                            "SCSI"
                        ]
                    ],
        "explanation":  "/dev 目录下以 sd 开头的设备名表示 SCSI 接口硬盘，以 hd 开头的表示 IDE 接口硬盘。"
    },
    {
        "type":  "fill",
        "stem":  "如果一个硬盘是接在IDE接口2的第一块硬盘，请问这个硬盘的第一个逻辑驱动器的代号为____",
        "answers":  [
                        [
                            "hdc5"
                        ]
                    ],
        "explanation":  "IDE 第二个接口的主盘为 hdc，逻辑分区从 5 开始编号，所以第一个逻辑驱动器是 hdc5。"
    },
    {
        "type":  "fill",
        "stem":  "CentOS使用____作为默认安装的引导装载程序",
        "answers":  [
                        [
                            "GRUB"
                        ]
                    ],
        "explanation":  "CentOS 默认使用 GRUB 作为引导装载程序，由它负责加载内核并向用户显示启动菜单。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中命令区分大小写。在命令行中，可以使用____tab键来自动补齐命令。",
        "answers":  [
                        [
                            "Tab"
                        ]
                    ],
        "explanation":  "Linux 命令区分大小写，按 Tab 键可以自动补齐命令名或文件名，提高输入效率。"
    },
    {
        "type":  "fill",
        "stem":  "如果要在一个命令行上输入和执行多条命令，可以使用____来分隔命令。",
        "answers":  [
                        [
                            "分号"
                        ]
                    ],
        "explanation":  "分号 ; 可以在一行中分隔多条命令，Shell 会按从左到右的顺序依次执行这些命令。"
    },
    {
        "type":  "fill",
        "stem":  "要使程序以后台方式执行，只需要在要执行的命令后跟上一个“____”符号。",
        "answers":  [
                        [
                            "\u0026"
                        ]
                    ],
        "explanation":  "在命令末尾加上 & 符号，可以使程序在后台运行，Shell 不必等待它结束就返回提示符。"
    },
    {
        "type":  "fill",
        "stem":  "断开一个长命令行，可以使用____，以将一个较长的命令分成多行表达，增强命令的可读性。",
        "answers":  [
                        [
                            "\\"
                        ]
                    ],
        "explanation":  "在 Shell 中，反斜杠 \\ 可以把一条长命令分成多行书写，回车后继续输入，从而增强可读性。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，用“.”代表____目录",
        "answers":  [
                        [
                            "当前"
                        ]
                    ],
        "explanation":  "在 Linux 中，单个点 . 代表当前目录，双点 .. 代表上一级目录，cd .. 即返回上级。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，用“~”代表用户的____目录",
        "answers":  [
                        [
                            "家 （home）",
                            "家",
                            "home"
                        ]
                    ],
        "explanation":  "波浪号 ~ 代表用户的家目录，cd ~ 可回到自己的家目录，cd ~user 则进入指定用户的家目录。"
    },
    {
        "type":  "fill",
        "stem":  "____命令用于显示用户当前所在的目录",
        "answers":  [
                        [
                            "pwd"
                        ]
                    ],
        "explanation":  "pwd 命令用于显示用户当前所在的工作目录，输出的是从根目录开始计算的绝对路径。"
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用于滚屏显示文件内容或是将多个文件合并成一个文件",
        "answers":  [
                        [
                            "cat"
                        ]
                    ],
        "explanation":  "cat 命令可以连续输出文件内容，常用于滚屏显示文件或把多个文件合并成一个文件。"
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用于查看系统的进程",
        "answers":  [
                        [
                            "ps"
                        ]
                    ],
        "explanation":  "ps 命令用于查看系统中当前运行的进程及其状态信息，常与 grep 配合查找特定进程。"
    },
    {
        "type":  "fill",
        "stem":  "____命令主要用来查看系统内存，虚拟内存的大小及占用情况",
        "answers":  [
                        [
                            "free"
                        ]
                    ],
        "explanation":  "free 命令用于显示系统物理内存和交换空间的总量、已用量及剩余量，常用 -h 选项以易读单位显示。"
    },
    {
        "type":  "fill",
        "stem":  "将前一个命令的标准输出作为后一个命令的标准输入，称之为 ____",
        "answers":  [
                        [
                            "管道"
                        ]
                    ],
        "explanation":  "管道把前一个命令的标准输出直接作为后一个命令的标准输入，其符号为竖线 |，可串联多条命令。"
    },
    {
        "type":  "fill",
        "stem":  "在shell编程时，使用方括号表示测试条件的规则是：方括号两边有 ____",
        "answers":  [
                        [
                            "空格"
                        ]
                    ],
        "explanation":  "使用方括号表示测试条件时，方括号左右两边都必须留有空格，否则 Shell 无法正确识别。"
    },
    {
        "type":  "fill",
        "stem":  "shell脚本中用字符 ____ 表示注释",
        "answers":  [
                        [
                            "#"
                        ]
                    ],
        "explanation":  "Shell 脚本中以 # 开头的内容为注释，解释器会忽略它，不会将其当作命令执行。"
    },
    {
        "type":  "fill",
        "stem":  "错误重定向的符号是 ____",
        "answers":  [
                        [
                            "2\u003e"
                        ]
                    ],
        "explanation":  "错误重定向使用 2>，它把命令的标准错误输出重定向到指定文件，而 > 只重定向标准输出。"
    },
    {
        "type":  "fill",
        "stem":  "使用 ____ 符号匹配任意多个字符（0个或多个）",
        "answers":  [
                        [
                            "*"
                        ]
                    ],
        "explanation":  "星号 * 是 Shell 通配符，可以匹配任意长度（包括零个字符）的字符串，常用于批量匹配文件名。"
    },
    {
        "type":  "fill",
        "stem":  "在vi编辑环境下，使用 ____ 键进行模式转换",
        "answers":  [
                        [
                            "esc"
                        ]
                    ],
        "explanation":  "在 vi 编辑器中，按 Esc 键可以从插入模式返回到命令模式，从而进行复制、删除等操作。"
    },
    {
        "type":  "fill",
        "stem":  "复制当前行整行的内容到剪贴板的命令是 ____",
        "answers":  [
                        [
                            "yy"
                        ]
                    ],
        "explanation":  "在 vi 命令模式下，yy 复制光标所在的整行内容，之后可用 p 命令粘贴到指定位置。"
    },
    {
        "type":  "fill",
        "stem":  "正则表达式一般以 ____ 为单位处理",
        "answers":  [
                        [
                            "行"
                        ]
                    ],
        "explanation":  "正则表达式一般以行为单位进行匹配处理，grep 等工具会逐行读取文本并判断是否匹配。"
    },
    {
        "type":  "fill",
        "stem":  "正则表达式中用字符 ____ 指向一行的开头",
        "answers":  [
                        [
                            "^"
                        ]
                    ],
        "explanation":  "正则表达式中 ^ 用于匹配一行的开头，$ 用于匹配一行的结尾，二者可限定匹配位置。"
    },
    {
        "type":  "fill",
        "stem":  "shell脚本中，if选择结构要以 ____ 语句结尾",
        "answers":  [
                        [
                            "fi"
                        ]
                    ],
        "explanation":  "Shell 脚本中的 if 选择结构必须以 fi 结尾，fi 与开头的 if 配对，标志条件分支结束。"
    },
    {
        "type":  "fill",
        "stem":  "如果只是禁止用户帐户登录系统，可将其启动shell设置为/bin/false或者/dev/null或 ____",
        "answers":  [
                        [
                            "/sbin/nologin"
                        ]
                    ],
        "explanation":  "把用户的登录 shell 设置为 /sbin/nologin，可以禁止该账户登录，登录时会收到提示信息。"
    },
    {
        "type":  "fill",
        "stem":  "可将/etc/passwd文件或/etc/shadow文件中关于user1帐户的passwd域的第一个字符前面加上一个 ____ 字符，达到禁用帐户的目的",
        "answers":  [
                        [
                            "*"
                        ]
                    ],
        "explanation":  "在 /etc/passwd 或 /etc/shadow 的密码域第一个字符前加 *，可使密码失效，从而禁用账户。"
    },
    {
        "type":  "fill",
        "stem":  "root用户的UID为 ____",
        "answers":  [
                        [
                            "0"
                        ]
                    ],
        "explanation":  "root 用户的 UID 固定为 0，系统以此识别超级用户，其权限不受普通文件权限限制。"
    },
    {
        "type":  "fill",
        "stem":  "普通用户的UID可以在创建时由管理员指定，如果不指定，用户的UID默认从 ____ 开始顺序编号",
        "answers":  [
                        [
                            "1000"
                        ]
                    ],
        "explanation":  "在 CentOS 7 等系统中，普通用户的 UID 默认从 1000 开始顺序编号，1000 以下通常保留给系统账户。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，创建用户帐户的同时也会创建一个与用户同名的组群，该组群是用户的 ____（私有组群）",
        "answers":  [
                        [
                            "主组群"
                        ]
                    ],
        "explanation":  "创建用户时系统默认创建与用户同名的组，该组就是用户的主组群，也称为私有组群，便于按组统一管理权限。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，所创建的用户帐户及其相关信息（密码除外）均放在 ____ 配置文件中。",
        "answers":  [
                        [
                            "/etc/passwd"
                        ]
                    ],
        "explanation":  "/etc/passwd 存放用户账户信息，包括用户名、UID、家目录和登录 shell，但不包含密码。"
    },
    {
        "type":  "fill",
        "stem":  "____ 是具有相同特性的用户的逻辑集合",
        "answers":  [
                        [
                            "用户组"
                        ]
                    ],
        "explanation":  "用户组是具有相同特性的用户的逻辑集合，管理员可以按组统一分配权限，简化用户管理。"
    },
    {
        "type":  "fill",
        "stem":  "每一个用户都有一个唯一的身份标识，用来表示用户的数字标识符称为 ____",
        "answers":  [
                        [
                            "UID"
                        ]
                    ],
        "explanation":  "UID 是用户的数字身份标识，系统内部通过 UID 区分用户，root 的 UID 为 0。"
    },
    {
        "type":  "fill",
        "stem":  "超级用户提示符是 ____",
        "answers":  [
                        [
                            "#"
                        ]
                    ],
        "explanation":  "超级用户 root 的命令提示符是 #，普通用户的提示符是 $，可据此判断当前身份。"
    },
    {
        "type":  "fill",
        "stem":  "普通用户提示符是 ____",
        "answers":  [
                        [
                            "$"
                        ]
                    ],
        "explanation":  "普通用户的命令提示符是 $，超级用户 root 的提示符是 #，二者可据此区分。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件系统是采用阶层式的树状目录结构，在该结构中的最上层是____ 目录。(填中文)",
        "answers":  [
                        [
                            "根"
                        ]
                    ],
        "explanation":  "Linux 文件系统采用阶层式树状目录结构，最上层是根目录 /，其他目录都由它派生。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中，以____ 方式访问设备。",
        "answers":  [
                        [
                            "文件"
                        ]
                    ],
        "explanation":  "Linux 将设备也抽象为文件来访问，相关设备文件统一存放在 /dev 目录中。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件类型有四类，分别是普通文件、设备文件、____ 文件、链接文件",
        "answers":  [
                        [
                            "目录"
                        ]
                    ],
        "explanation":  "Linux 的文件类型分为普通文件、设备文件、目录文件和链接文件四类，可用 ls -l 首字符判断。"
    },
    {
        "type":  "fill",
        "stem":  "Linux的文件类型有四类，分别是普通文件、____ 文件、目录文件、链接文件",
        "answers":  [
                        [
                            "设备"
                        ]
                    ],
        "explanation":  "Linux 文件类型分为普通文件、设备文件、目录文件和链接文件四类，ls -l 首字符可帮助判断。"
    },
    {
        "type":  "fill",
        "stem":  "执行ls -l命令后，所显示的结果中，第一个字符为d表示____",
        "answers":  [
                        [
                            "目录"
                        ]
                    ],
        "explanation":  "执行 ls -l 后，输出结果第一个字符为 d 表示目录文件，- 表示普通文件，l 表示链接文件。"
    },
    {
        "type":  "fill",
        "stem":  "用来存放外围设备代号文件的系统目录是____。",
        "answers":  [
                        [
                            "/dev"
                        ]
                    ],
        "explanation":  "/dev 目录用于存放设备文件，也就是各种外围设备在 Linux 系统中的代号文件，如硬盘和终端。"
    },
    {
        "type":  "fill",
        "stem":  "用来存放与系统设置、管理相关的文件(如passwd,shadow等)的系统目录是____。",
        "answers":  [
                        [
                            "/etc"
                        ]
                    ],
        "explanation":  "/etc 目录存放与系统设置和管理相关的配置文件，例如 passwd、shadow 等。"
    },
    {
        "type":  "fill",
        "stem":  "用来存放操作系统运行时所使用的各种命令程序的系统目录是____。",
        "answers":  [
                        [
                            "/bin"
                        ]
                    ],
        "explanation":  "/bin 目录存放操作系统运行和普通用户日常使用的基本命令程序，如 ls、cp、mv 等。"
    },
    {
        "type":  "fill",
        "stem":  "用来存放系统启动时必须读取的文件，包括系统内核，该系统目录是____。",
        "answers":  [
                        [
                            "/boot"
                        ]
                    ],
        "explanation":  "/boot 目录存放系统启动时必须读取的文件，包括系统内核和 GRUB 等引导程序。"
    },
    {
        "type":  "fill",
        "stem":  "chown命令可以同时修改文件的所有者和属组，用“:”或“____”分隔",
        "answers":  [
                        [
                            "."
                        ]
                    ],
        "explanation":  "chown 命令可以同时修改文件的所有者和属组，二者之间用冒号或点号分隔，如 user.group。"
    },
    {
        "type":  "fill",
        "stem":  "用于指定系统所用的DNS服务器的IP地址，还可以设置当前主机所在的域以及DNS搜寻路径等的配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/resolv.conf"
                        ]
                    ],
        "explanation":  "/etc/resolv.conf 用于配置 DNS 服务器的 IP 地址，还可以设置主机所在域和 DNS 搜索路径。"
    },
    {
        "type":  "fill",
        "stem":  "用于保存各种网络服务名称与该网络服务所使用的协议及默认端口号的映射关系的配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/services"
                        ]
                    ],
        "explanation":  "/etc/services 保存各种网络服务名称与该服务所用协议及默认端口号的映射关系。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，ifconfig命令加上____选项，可以显示所有的网络接口，包括启动的和未启动的",
        "answers":  [
                        [
                            "-a"
                        ]
                    ],
        "explanation":  "ifconfig 加上 -a 选项可以显示所有网络接口，包括已经启动和尚未启动的接口。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令显示或者临时设置当前主机名称",
        "answers":  [
                        [
                            "hostname"
                        ]
                    ],
        "explanation":  "hostname 命令可以显示当前主机名称，也可以在命令后直接给出新名称来临时修改。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令激活不活动的网络接口设备",
        "answers":  [
                        [
                            "ifup"
                        ]
                    ],
        "explanation":  "ifup 命令用于激活指定的网络接口设备，例如 ifup eth0 可以启动 eth0 接口。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，查看本机路由表，添加、删除路由条目，设置默认网关的命令是____",
        "answers":  [
                        [
                            "route"
                        ]
                    ],
        "explanation":  "route 命令用于查看本机路由表，还可以添加、删除路由条目以及设置默认网关，是传统网络配置工具。"
    },
    {
        "type":  "fill",
        "stem":  "Centos 6.0使用的网络守护进程服务程序是____，它也被称为超级服务器",
        "answers":  [
                        [
                            "xinetd"
                        ]
                    ],
        "explanation":  "xinetd 是 CentOS 6 使用的网络守护进程服务程序，它统一管理多项网络服务，被称为超级服务器。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，添加系统账号（如centos用户）的samba账户，可以使用的命令是____",
        "answers":  [
                        [
                            "smbpasswd"
                        ]
                    ],
        "explanation":  "smbpasswd 命令用于添加 Samba 账户并设置其密码，使该用户可以访问 Samba 共享。"
    },
    {
        "type":  "fill",
        "stem":  "samba的主配置文件是____（写绝对路径）",
        "answers":  [
                        [
                            "/etc/samba/smb.conf"
                        ]
                    ],
        "explanation":  "Samba 服务的主配置文件是 /etc/samba/smb.conf，其中定义共享目录和访问权限。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux网络配置中，可以通过运行____命令查看系统当前运行的守护进程",
        "answers":  [
                        [
                            "ps"
                        ]
                    ],
        "explanation":  "ps 命令用于查看系统当前运行的进程，结合 -ef 等选项还可以查看守护进程的详细信息。"
    },
    {
        "type":  "fill",
        "stem":  "在Linux系统中命令____大小写。在命令行中，可以使用____键来自动补齐命令。",
        "answers":  [
                        [
                            "区分"
                        ],
                        [
                            "Tab"
                        ]
                    ],
        "explanation":  "Linux 命令区分大小写，在命令行中按 Tab 键可以自动补齐命令名或文件名。"
    },
    {
        "type":  "fill",
        "stem":  "如果要在一个命令行上输入和执行多条命令，可以使用____来分隔命令。",
        "answers":  [
                        [
                            "分号（;）",
                            "分号",
                            ";"
                        ]
                    ],
        "explanation":  "分号 ; 可以在一个命令行上分隔多条命令，Shell 会按从左到右的顺序依次执行。"
    },
    {
        "type":  "fill",
        "stem":  "要使程序以后台方式执行，只需要在要执行的命令后跟上一个____符号。",
        "answers":  [
                        [
                            "\u0026"
                        ]
                    ],
        "explanation":  "在要执行的命令末尾加上 & 符号，可以使程序在后台运行，Shell 会立即返回命令提示符。"
    },
    {
        "type":  "fill",
        "stem":  "____代表当前目录，也可以用 ./ 来表示；____代表上一层目录，也可以用 ../ 来表示。",
        "answers":  [
                        [
                            "."
                        ],
                        [
                            ".."
                        ]
                    ],
        "explanation":  "点 . 代表当前目录，也可以用 ./ 表示；双点 .. 代表上一级目录，也可以用 ../ 表示。"
    },
    {
        "type":  "fill",
        "stem":  "若文件名前多一个“.”，则代表该文件为____。可以使用____命令查看隐藏文件。",
        "answers":  [
                        [
                            "隐藏文件"
                        ],
                        [
                            "ls -a"
                        ]
                    ],
        "explanation":  "文件名前多一个点表示该文件为隐藏文件，使用 ls -a 命令可以查看包括隐藏文件在内的所有文件。"
    },
    {
        "type":  "fill",
        "stem":  "一个 bash Shell 脚本的第一行是____。",
        "answers":  [
                        [
                            "#!/bin/bash"
                        ]
                    ],
        "explanation":  "bash Shell 脚本的第一行通常写作 #!/bin/bash，用来指定执行该脚本的命令解释器。"
    },
    {
        "type":  "fill",
        "stem":  "Shell 执行脚本的方式之一：bash \u003c Shell 程序名，这种方法是利用____，使 Shell 命令解释程序的输入来自指定的 Shell 程序文件。",
        "answers":  [
                        [
                            "输入重定向（\u003c）",
                            "输入重定向",
                            "\u003c"
                        ]
                    ],
        "explanation":  "bash < 脚本名 利用输入重定向，使 Shell 命令解释程序的输入来自指定的脚本文件。"
    },
    {
        "type":  "fill",
        "stem":  "[ ] 表示____测试。注意这里的空格很重要，要注意在“[”后面和“]”前面都必须要有空格。",
        "answers":  [
                        [
                            "条件"
                        ]
                    ],
        "explanation":  "[ ] 表示条件测试，方括号后面和前面都必须留有空格，否则 Shell 无法正确解析测试表达式。"
    },
    {
        "type":  "fill",
        "stem":  "在 Shell 中，then 和 fi 是分开的语句。如果要在同一行里面输入，则需要用____将它们隔开。",
        "answers":  [
                        [
                            "分号（;）",
                            "分号",
                            ";"
                        ]
                    ],
        "explanation":  "then 和 fi 通常分开写在不同行；如果要在同一行输入，需要用分号将它们隔开。"
    },
    {
        "type":  "fill",
        "stem":  "case 行尾必须为单词 in，每个模式必须以____结束，____表示命令序列结束。",
        "answers":  [
                        [
                            ")",
                            "）"
                        ],
                        [
                            ";;"
                        ]
                    ],
        "explanation":  "case 语句中每个模式以右括号 ) 结束，而命令序列以双分号 ;; 表示结束。"
    },
    {
        "type":  "fill",
        "stem":  "Linux 操作系统是多____多任务的操作系统，它允许多个用户同时登录到系统，使用系统资源。",
        "answers":  [
                        [
                            "用户"
                        ]
                    ],
        "explanation":  "Linux 是多用户、多任务操作系统，允许多个用户同时登录系统并共享硬件和软件资源。"
    },
    {
        "type":  "fill",
        "stem":  "Linux 系统下的用户账号分为两种：____和____。",
        "answers":  [
                        [
                            "超级用户（root）",
                            "超级用户",
                            "root"
                        ],
                        [
                            "普通用户"
                        ]
                    ],
        "explanation":  "Linux 系统下的用户账号分为超级用户（root）和普通用户两种，二者权限不同。"
    },
    {
        "type":  "fill",
        "stem":  "CentOS 7 中 root 用户的 UID 为____，普通用户的 UID 可以在创建时由管理员指定，如果不指定，普通用户的 UID 默认从____开始顺序编号。",
        "answers":  [
                        [
                            "0"
                        ],
                        [
                            "1000"
                        ]
                    ],
        "explanation":  "CentOS 7 中 root 用户的 UID 为 0，普通用户的 UID 默认从 1000 开始顺序编号。"
    },
    {
        "type":  "fill",
        "stem":  "在 Linux 系统中，所创建的用户账户及其相关信息（口令除外）均放在____配置文件中。",
        "answers":  [
                        [
                            "/etc/passwd"
                        ]
                    ],
        "explanation":  "/etc/passwd 存放用户账户及其相关信息，但不包括口令，口令保存在 /etc/shadow。"
    },
    {
        "type":  "fill",
        "stem":  "由于所有用户对 /etc/passwd 文件均有____权限，为了增强系统的安全性，用户经过加密之后的口令都存放在____文件中。",
        "answers":  [
                        [
                            "读（r）",
                            "读",
                            "r"
                        ],
                        [
                            "/etc/shadow"
                        ]
                    ],
        "explanation":  "所有用户对 /etc/passwd 都有读权限，因此加密口令被移到仅 root 可读的 /etc/shadow 中。"
    },
    {
        "type":  "fill",
        "stem":  "组群账户的信息存放在____文件中，而关于组群管理的信息（组群口令、组群成员等）则存放在____中。",
        "answers":  [
                        [
                            "/etc/group"
                        ],
                        [
                            "/etc/gshadow"
                        ]
                    ],
        "explanation":  "组群账户信息存放在 /etc/group，组口令和成员管理等组群管理信息存放在 /etc/gshadow。"
    }
]
};