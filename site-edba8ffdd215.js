const sources=[["3M\uFF5CEBO 12F\uFF0F16F \u7522\u54C1\u8CC7\u6599","\u7522\u54C1\u5149\u5B78\u7279\u6027\u3001\u63D2\u82AF\u901A\u9053\u6578\u8207\u6E2C\u8A66\u689D\u4EF6\u3002","https://multimedia.3m.com/mws/media/2640181O/3m-ebo-ferrule-product-detail-sheet.pdf"],["3M\uFF5C\u8207\u7389\u6676\u5149\u5408\u4F5C\u516C\u544A","2026-10-19\u3002\u6DB5\u84CB EBO \u63D2\u82AF\u3001CPO \u8207\u76F8\u95DC\u5149\u4E92\u9023\u7684\u958B\u767C\u53CA\u88FD\u9020\u6E96\u5099\u3002","https://news.3m.com/2026-10-19-3M-announces-collaboration-with-GSEO-to-advance-Expanded-Beam-Optical-manufacturing-and-development"],["OIF\uFF5CCPO \u67B6\u69CB\u6587\u4EF6","\u7CFB\u7D71\u5206\u5DE5\u3001\u5149\u5F15\u64CE\u3001\u96F7\u5C04\u4F4D\u7F6E\u3001\u5C01\u88DD\u548C\u5149\u8DEF\u7BC4\u4F8B\u3002","https://www.oiforum.com/wp-content/uploads/OIF-Co-Packaging-FD-01.0.pdf"],["OIF\uFF5CELSFP 2.0","\u5916\u7F6E\u96F7\u5C04\u7684\u9762\u677F\u6A21\u7D44\u3001\u63D2\u63A5\u3001\u5B89\u5168\u53CA\u71B1\u74B0\u5883\u3002","https://www.oiforum.com/wp-content/uploads/OIF-ELSFP-02.0.pdf"],["imec\uFF5C\u9AD8\u5BC6\u5EA6 CPO \u7684\u77FD\u5149\u5B50\u4ECB\u9762","\u7AEF\u9762\u8026\u5408\u3001\u6A21\u5834\u8F49\u63DB\u3001\u9AD8\u5BC6\u5EA6\u5149\u7E96\u4ECB\u9762\u53CA\u91CF\u7522\u7D44\u88DD\u3002","https://www.imec-int.com/en/articles/interfacing-silicon-photonics-high-density-co-packaged-optics"],["Optics Express\uFF5C\u53EF\u62C6\u5F0F\u64F4\u675F\u8026\u5408\u7814\u7A76","\u4EE5\u64F4\u675F\u7AEF\u9762\u8026\u5408\u7814\u7A76\u53EF\u62C6\u5378\u3001\u9AD8\u901A\u9053\u6578\u7684\u6676\u7247\u5149 I/O\u3002","https://pubmed.ncbi.nlm.nih.gov/36785169/"],["EBO MSA\uFF5C\u7522\u696D\u5354\u8B70","\u591A\u4F9B\u61C9\u5546\u4E92\u901A\u6027\u5DE5\u4F5C\u8207\u6210\u54E1\u540D\u55AE\u3002","https://ebomsa.org/"],["\u4F4F\u53CB\u96FB\u5DE5\uFF5CEBO \u7DDA\u7D44","\u63A1\u7528 3M EBO \u63D2\u82AF\u7684 12 \u82AF\u8207 16 \u82AF\u7DDA\u7D44\u6848\u4F8B\u3002","https://sumitomoelectric.com/Advanced_Multi-fiber_Connectors/EBO"],["Rosenberger\uFF5CEBO MPE \u63A5\u982D","\u975E\u63A5\u89F8\u5F0F\u64F4\u675F\u63D2\u82AF\u6574\u5408\u9032\u63A5\u982D\u5916\u6BBC\u7684\u6848\u4F8B\u3002","https://www.rosenberger.com/product/ebo-mpe-connector/"],["\u53F0\u7A4D\u96FB\uFF5CCOUPE \u8207\u5148\u9032\u5C01\u88DD","COUPE \u7684\u96FB\u6676\u7247\uFF0F\u5149\u6676\u7247\u6574\u5408\u8207 CoWoS \u6280\u8853\u3002","https://investor.tsmc.com/static/annualReports/2024/english/ebook/files/basic-html/page102.html"],["NVIDIA\uFF5C\u77FD\u5149\u5B50\u7DB2\u8DEF\u4EA4\u63DB\u5668","\u516C\u958B\u7684\u4EA4\u63DB\u5668\u67B6\u69CB\u8207\u6676\u5713\u3001\u5C01\u88DD\u3001\u96F7\u5C04\u3001\u7CFB\u7D71\u4F9B\u61C9\u93C8\u89D2\u8272\u3002","https://developer.nvidia.com/blog/?p=97917"],["Journal of Lightwave Technology\uFF5C\u53EF\u62C6\u5F0F\u5149\u6676\u7C92\u63A5\u982D","\u6676\u7247\u7AEF\u7684\u53EF\u62C6\u4ECB\u9762\u3001\u5149\u6A4B\u8207\u5C01\u88DD\u91CD\u5DE5\u3002","https://opg.optica.org/jlt/abstract.cfm?uri=jlt-41-19-6315"],["OIF\uFF5C\u5BE6\u4F5C\u5354\u8B70\u7D22\u5F15","3.2T CPO \u5F15\u64CE\u5354\u8B70\u53CA ELSFP \u7B49\u76F8\u9130\u898F\u7BC4\u3002","https://www.oiforum.com/technical-work/implementation-agreements-ias/"],["Applied Optics\uFF5C\u64F4\u675F\u63A5\u982D\u5C0D\u4F4D","\u5BE6\u9A57\u5206\u6790\u6A6B\u5411\u932F\u4F4D\u8207\u89D2\u5EA6\u8AA4\u5DEE\u5C0D\u64F4\u675F\u63A5\u982D\u8026\u5408\u7684\u5F71\u97FF\u3002","https://opg.optica.org/ao/abstract.cfm?uri=ao-55-2-341"],["Molex\uFF5C\u53EF\u62C6\u5F0F\u6676\u7C92\u5149\u4ECB\u9762","\u6676\u5713\u7D1A\u6E2C\u8A66\u3001\u56DE\u710A\u5F8C\u5149\u7E96\u88DD\u914D\u8207\u8026\u5408\u65B9\u5F0F\u7684\u7522\u54C1\u6848\u4F8B\u3002","https://supplychain.molex.com/content/molex/molex-dot-com/language-masters/en/products/optical-solutions/teraverse-detachable-optical-chiplet-connectors.html"],["Nature\uFF5C\u77FD\u5149\u5B50\u8207\u8584\u819C\u922E\u9178\u92F0\u7570\u8CEA\u6574\u5408","\u8584\u819C\u922E\u9178\u92F0 Pockels \u6548\u61C9\u8207\u77FD\u5149\u5B50\u884C\u6CE2\u8ABF\u8B8A\u5668\u3002","https://pubmed.ncbi.nlm.nih.gov/32121890/"],["Broadcom\uFF5CBailly 51.2T","8 \u9846 6.4 Tb/s \u5149\u5F15\u64CE\u6574\u5408\u81F3\u4E00\u5EA7\u4EA4\u63DB\u5668\u7684\u516C\u958B\u5BE6\u4F8B\u3002","https://www.broadcom.com/company/news/product-releases/61946"],["SENKO\uFF5CLightmatter \u53EF\u62C6\u5F0F\u4ECB\u9762","\u5782\u76F4\u64F4\u675F\u5149\u5B78\u7D50\u5408\u53EF\u62C6\u7684\u6676\u7247\u7AEF\u63A5\u982D\u3002","https://www.senko.com/senko-collaborates-with-lightmatter-on-detachable-connectivity-to-the-pic-for-3d-co-packaged-optics/"]],components={asic:{label:"\u4EA4\u63DB ASIC",short:"ASIC",role:"ELECTRICAL CORE",copy:"\u4EA4\u63DB ASIC \u5C07\u5C01\u5305\u9001\u5165\u5C0D\u61C9\u7684 SerDes \u9AD8\u901F\u901A\u9053\u3002CPO \u628A\u5927\u90E8\u5206\u677F\u4E0A\u9AD8\u901F\u96FB\u50B3\u8F38\u63DB\u6210\u5C01\u88DD\u5167\u77ED\u96FB\u9023\u63A5\uFF0C\u518D\u7531\u5149\u7E96\u8DE8\u8A2D\u5099\u50B3\u8F38\u3002",key:"\u77ED\u96FB\u8DEF\u53EF\u964D\u4F4E\u7B49\u5316\u8207\u9A45\u52D5\u8CA0\u64D4\uFF0C\u7E3D\u529F\u8017\u4ECD\u8981\u52A0\u4E0A\u5149\u5F15\u64CE\u3001\u96F7\u5C04\u3001\u76E3\u63A7\u8207\u6563\u71B1\u3002",refs:[3,11]},eic:{label:"\u9A45\u52D5\u8207\u63A5\u6536\u96FB\u8DEF",short:"EIC",role:"ELECTRONIC IC",copy:"TX \u7684 driver \u628A\u96FB\u8A0A\u865F\u8F49\u6210\u8ABF\u8B8A\u5668\u6240\u9700\u7684\u96FB\u58D3\u6216\u96FB\u6D41\u3002RX \u7684 TIA \u628A\u5149\u5075\u6E2C\u5668\u7684\u5C0F\u96FB\u6D41\u8F49\u6210\u96FB\u58D3\uFF0C\u5F8C\u7E8C\u7531\u63A5\u6536\u96FB\u8DEF\u5FA9\u539F\u8A0A\u865F\u3002",key:"EIC \u8207 PIC \u53EF\u4EE5\u4E26\u6392\u6216\u5806\u758A\u3002\u5FAE\u51F8\u584A\u3001\u9375\u5408\u8207\u96FB\u6E90\u5B8C\u6574\u6027\u6703\u5F71\u97FF\u9AD8\u983B\u6548\u80FD\u3002",refs:[3,10]},pic:{label:"\u77FD\u5149\u5B50\u6676\u7247",short:"PIC",role:"PHOTONIC IC",copy:"TX \u7684\u8ABF\u8B8A\u5668\u628A\u8CC7\u6599\u5BEB\u9032\u9023\u7E8C\u5149\uFF0C\u6CE2\u5C0E\u5C07\u5149\u9001\u5F80\u8026\u5408\u5668\u3002RX \u7531\u6CE2\u5C0E\u5C0E\u5411\u5149\u5075\u6E2C\u5668\uFF0C\u8F38\u51FA\u5C0D\u61C9\u96FB\u6D41\u3002\u6709\u4E9B\u8A2D\u8A08\u5728 PIC \u4E0A\u6574\u5408\u5206\u5149\u5668\u8207\u6CE2\u5206\u591A\u5DE5\u3002",key:"\u5E38\u898B\u8ABF\u8B8A\u65B9\u6848\u5305\u542B\u77FD MZM \u8207\u74B0\u5F62\u8ABF\u8B8A\u5668\u3002\u74B0\u5F62\u5668\u4EF6\u901A\u5E38\u9700\u8981\u63A7\u6EAB\u6216\u9396\u5B9A\u6CE2\u9577\u3002",refs:[3,5]},fau:{
  label:"光纖陣列單元",short:"FAU",role:"FIBER-TO-CHIP",
  copy:'FAU 把多根光纖固定在設計位置。端面耦合（EC）對準 PIC 側邊，光柵耦合（GC）對準晶片表面。兩者都能搭配水平放置的光纖。<br><a class="study-link" href="#chip-coupling">比較三種出纖配置</a>',
  key:'V 溝控制相鄰纖芯的節距。膠材固化後要逐芯重測損耗，確認整排仍然對準。<br><a class="study-link" href="#fau-array">拆開 FAU 看定位結構</a>',
  refs:[5,36]
},ferrule:{label:"可拆式光纖介面",short:"接頭",role:"FIBER CONNECTION",
  copy:"模型畫的是引擎側可拆的光纖介面。Bailly 的 BFC 是讓機內光纖線組與光引擎對接的例子。",
  key:"FAU 固定多芯光纖的位置。若接頭採擴束光學（EBO），光束還會經準直與重新聚焦。面板雙工 LC 位於機箱前側。",
  refs:[6,36,38]},fiber:{label:"\u8CC7\u6599\u5149\u7E96",short:"FIBER",role:"OPTICAL LINK",copy:"\u6536\u767C\u7684\u8CC7\u6599\u5149\u53EF\u8D70\u4E0D\u540C\u5149\u7E96\uFF0C\u6216\u4F9D\u898F\u683C\u5171\u7528\u5149\u7E96\u3002\u5E73\u884C\u5149\u628A\u901A\u9053\u5206\u5230\u591A\u689D\u5149\u7E96\uFF0C\u6CE2\u5206\u591A\u5DE5\u5247\u628A\u591A\u500B\u6CE2\u9577\u5408\u5230\u540C\u4E00\u689D\u7E96\u3002",key:"\u5149\u7E96\u7DE8\u6392\u5FC5\u9808\u9023\u540C\u6975\u6027\u3001\u5F4E\u6298\u534A\u5F91\u3001\u652F\u8DEF\u6A19\u793A\u8207\u53EF\u7DAD\u4FEE\u6027\u9A57\u8B49\u3002",refs:[3,11]},laser:{label:"\u5916\u7F6E\u9023\u7E8C\u5149\u96F7\u5C04",short:"ELS",role:"CONTINUOUS-WAVE SOURCE",copy:"\u5916\u7F6E\u96F7\u5C04\u8F38\u51FA\u9023\u7E8C\u5149\uFF08CW\uFF09\u3002\u5149\u7D93\u7368\u7ACB\u4F9B\u5149\u8DEF\u5F91\u9001\u5165 PIC\uFF0C\u7136\u5F8C\u624D\u7531 TX \u8ABF\u8B8A\u5668\u5BEB\u5165\u8CC7\u6599\u3002\u67D0\u4E9B\u5149\u5F15\u64CE\u4E5F\u53EF\u6574\u5408\u96F7\u5C04\u3002",key:"\u9762\u677F\u5F0F ELSFP \u53EF\u5206\u958B\u96F7\u5C04\u7684\u71B1\u74B0\u5883\u4E26\u652F\u63F4\u73FE\u5834\u66F4\u63DB\u3002\u4F9B\u5149\u9810\u7B97\u8981\u8A08\u5165\u5206\u5149\u3001\u9023\u63A5\u53CA\u76E3\u6E2C\u3002",refs:[3,4]},feed:{label:"\u4F9B\u5149\u7E96\u8207\u8026\u5408\u5668",short:"PM FIBER",role:"LASER DELIVERY",copy:"\u793A\u610F\u4E2D\u7684\u7368\u7ACB\u5149\u7E96\u628A\u672A\u8ABF\u8B8A\u5149\u9001\u81F3 PIC\u3002\u82E5\u5F15\u64CE\u5C0D\u5165\u5C04\u504F\u632F\u654F\u611F\uFF0C\u53EF\u4F7F\u7528\u4FDD\u504F\u5149\u7E96\uFF08PM fiber\uFF09\u4E26\u63A7\u5236\u8EF8\u5411\u5C0D\u6E96\u3002",key:"\u5206\u7D66\u591A\u500B\u8ABF\u8B8A\u5668\u6642\uFF0C\u6BCF\u4E00\u652F\u8DEF\u5F97\u5230\u7684\u5149\u529F\u7387\u53D6\u6C7A\u65BC\u5206\u5149\u6BD4\u3001\u8026\u5408\u6548\u7387\u8207\u5206\u914D\u640D\u5931\u3002",refs:[3,4]},substrate: {
  label:"封裝載板", short:"載板", role:"PACKAGE SUBSTRATE",
  copy:"交換 ASIC 與光引擎共用封裝載板。載板支撐晶粒，並提供短距電互連、供電及接地。載板再透過封裝接點連到下方的交換器主板。",
  key:"模型顯示通用的封裝層級。各平台可採有機載板、局部橋接或不同中介層。玻璃 TGV 的用途另外在玻璃區示範。",
  refs:[3,10,19]
},cooling:{label:"\u5747\u71B1\u8207\u6563\u71B1\u7D50\u69CB",short:"LID",role:"THERMAL PATH",copy:"\u5C01\u88DD\u4E0A\u65B9\u7528\u5C0E\u71B1\u4ECB\u9762\u6750\u6599\u63A5\u5230\u5747\u71B1\u84CB\u6216\u51B7\u677F\uFF0C\u628A ASIC\uFF0FEIC \u7684\u71B1\u5E36\u8D70\u3002\u5149\u5F15\u64CE\u5468\u908A\u540C\u6642\u8981\u4FDD\u7559\u5149\u7E96\u8D70\u7DDA\u3001\u8026\u5408\u8207\u88DD\u914D\u7A7A\u9593\u3002",key:"\u6EAB\u5EA6\u5FAA\u74B0\u8207\u6750\u6599\u71B1\u81A8\u8139\u5DEE\u6703\u6539\u8B8A\u5C0D\u4F4D\u3002\u6563\u71B1\u3001\u6A5F\u69CB\u3001\u8026\u5408\u8207\u7DAD\u8B77\u7A7A\u9593\u9700\u8981\u4E00\u8D77\u8A2D\u8A08\u3002",refs:[3,4,11]}},signalPaths={tx:["asic","eic","pic","fau","ferrule","fiber"],rx:["fiber","ferrule","fau","pic","eic","asic"],laser:["laser","feed","pic"]},engineNotes=[["\u5F9E\u96FB\u5230\u5149\uFF0C\u5149\u53C8\u600E\u9EBC\u8B8A\u56DE\u96FB\uFF1F","TX \u793A\u610F\u70BA ASIC \u2192 SerDes\uFF0Fdriver \u2192 PIC \u8ABF\u8B8A\u5668 \u2192 \u8026\u5408\u5668 \u2192 \u5149\u7E96\uFF1BRX \u793A\u610F\u70BA\u5149\u7E96 \u2192 PIC \u8026\u5408\u5668\uFF0F\u5075\u6E2C\u5668 \u2192 TIA\uFF0F\u63A5\u6536\u96FB\u8DEF \u2192 ASIC\u3002\u5916\u7F6E\u96F7\u5C04\u7684 CW \u5149\u5728\u8ABF\u8B8A\u4E4B\u524D\u5148\u9001\u81F3 PIC\u3002",[3,4]],["MZM\u3001\u5FAE\u74B0\u8207\u8584\u819C\u922E\u9178\u92F0","MZM \u900F\u904E\u5169\u81C2\u76F8\u4F4D\u5DEE\u8F49\u6210\u5149\u5F37\u8B8A\u5316\u3002\u5FAE\u74B0\u4EE5\u5171\u632F\u72C0\u614B\u6539\u8B8A\u900F\u5C04\uFF0C\u9762\u7A4D\u5C0F\uFF0C\u4E5F\u53EF\u80FD\u9700\u8981\u6EAB\u63A7\u3002\u8584\u819C\u922E\u9178\u92F0\uFF08TFLN\uFF09\u53EF\u5229\u7528 Pockels \u6548\u61C9\u505A\u9AD8\u901F\u76F8\u4F4D\u8ABF\u8B8A\uFF1B\u7570\u8CEA\u6574\u5408\u9700\u8981\u53E6\u5916\u89E3\u6C7A\u6CE2\u5C0E\u8F49\u63A5\u3001\u9A45\u52D5\u8207\u5C01\u88DD\u3002",[3,16]],["怎麼看出 FAU 搭配 EC 還是 GC？","找光穿過晶片的位置。端面耦合（EC）從側邊進出，光柵耦合（GC）則經表面光柵。稜鏡能讓水平光纖對準表面光柵，因此只看光纖朝向還無法判斷。<a class='study-link' href='#chip-coupling'>看三種光路</a>",[5,61,62]]],eboNotes=[["\u64F4\u675F\u3001\u6E96\u76F4\u3001\u805A\u7126\u5404\u505A\u4EC0\u9EBC\uFF1F","\u7B2C\u4E00\u5074\u628A\u5149\u7E96\u5C0F\u6A21\u5834\u8F49\u6210\u8F03\u5927\u7684\u81EA\u7531\u7A7A\u9593\u5149\u675F\uFF0C\u8B93\u5149\u5728\u77ED\u9593\u9699\u5167\u63A5\u8FD1\u6E96\u76F4\uFF1B\u7B2C\u4E8C\u5074\u505A\u53CD\u5411\u7684\u6A21\u5F0F\u8F49\u63DB\u3002\u7C21\u5716\u4EE5\u76F4\u5217\u900F\u93E1\u8868\u793A\u3002\u5BE6\u7269\u53EF\u7528\u7403\u900F\u93E1\u3001\u5FAE\u900F\u93E1\u9663\u5217\u6216\u6298\u8F49\u5F0F\u53CD\u5C04\u5149\u5B78\uFF1B\u90E8\u5206\u63D2\u82AF\u4EE5\u53CD\u5C04\u66F2\u9762\u5728\u7DCA\u6E4A\u5C01\u88DD\u5167\u5B8C\u6210\u5149\u8DEF\u6298\u8F49\u8207\u6E96\u76F4\u3002",[1,9,14]],["\u70BA\u4EC0\u9EBC\u7070\u5875\u6BD4\u8F03\u4E0D\u5BB9\u6613\u906E\u4F4F\u5149\uFF1F","\u5149\u6591\u9762\u7A4D\u96A8\u76F4\u5F91\u5E73\u65B9\u589E\u52A0\u3002\u540C\u4E00\u7C92\u7070\u5875\u82E5\u843D\u5728\u5149\u675F\u4E2D\u5FC3\uFF0C\u64CB\u4F4F\u7684\u80FD\u91CF\u6BD4\u4F8B\u901A\u5E38\u8F03\u5C0F\u3002\u7070\u5875\u504F\u5FC3\u3001\u7A4D\u5875\u3001\u6307\u7D0B\u3001\u522E\u50B7\u548C\u53D7\u6C59\u4ECB\u9762\u6703\u5E36\u4F86\u4E0D\u540C\u7D50\u679C\uFF0C\u5BE6\u7269\u4ECD\u6709\u6E05\u6F54\u8207\u6AA2\u67E5\u6D41\u7A0B\u3002",[1,9]],["\u64F4\u675F\u70BA\u4F55\u66F4\u6311\u89D2\u5EA6\uFF1F","\u7B49\u5C3A\u5BF8\u9AD8\u65AF\u6A21\u5834\u8FD1\u4F3C\u4E0B\uFF0C\u6A6B\u79FB\u640D\u5931\u96A8 (\u0394x/w)\xB2 \u589E\u52A0\uFF0C\u50BE\u659C\u640D\u5931\u96A8 (\u03C0w\u03B8/\u03BB)\xB2 \u589E\u52A0\u3002\u628A w \u505A\u5927\u53EF\u653E\u5BEC\u6A6B\u79FB\uFF0C\u89D2\u5EA6\u5BB9\u5DEE\u6703\u8B8A\u7DCA\u3002\u591A\u82AF\u9663\u5217\u9084\u8981\u7BA1\u63A7\u65CB\u8F49\u3001\u7BC0\u8DDD\u8AA4\u5DEE\u8207\u908A\u7DE3\u901A\u9053\u3002",[6,14]],["\u8A08\u7B97\u6A21\u578B\u53CA\u5047\u8A2D","\u4EE5 \u03BB\uFF1D1.31 \xB5m\u3001w\uFF1DMFD/2\uFF0C\u7269\u7406\u63A5\u89F8\u7684\u56FA\u5B9A MFD \u8A2D\u70BA 9 \xB5m\uFF1BEBO \u7684\u9810\u8A2D 80 \xB5m \u70BA\u793A\u610F\u503C\u3002\u6A6B\u79FB \u03B7\u2093\uFF1Dexp[\u2212(\u0394x/w)\xB2]\uFF1B\u50BE\u89D2 \u03B7\u03B8\uFF1Dexp[\u2212(\u03C0w\u03B8/\u03BB)\xB2]\uFF0C\u03B8 \u7528\u5F27\u5EA6\u3002\u4E2D\u5FC3\u5713\u5F62\u906E\u64CB\u4EE5 \u03B7d\uFF1Dexp[\u22122(r/w)\xB2] \u4F30\u8A08\u5E7E\u4F55\u900F\u5149\uFF1B\u03B7\u2248\u03B7\u2093\u03B7\u03B8\u03B7d\uFF0C\u9644\u52A0\u640D\u5931\uFF1D\u221210 log\u2081\u2080\u03B7\u3002",[6,14]],["\u54EA\u4E9B\u6548\u61C9\u9700\u8981\u5BE6\u6E2C\uFF1F","\u6A21\u578B\u628A\u7070\u5875\u8996\u70BA\u4E0D\u900F\u660E\u5713\u76E4\uFF0C\u4E14\u7368\u7ACB\u76F8\u4E58\u3002\u7E5E\u5C04\u3001\u6563\u5C04\u3001\u53CD\u5C04\u3001\u9593\u9699\u8207\u7126\u8DDD\u8AA4\u5DEE\u3001\u5149\u6591\u88C1\u5207\u3001\u504F\u632F\u3001\u7070\u5875\u504F\u5FC3\u53CA\u88DD\u914D\u516C\u5DEE\u5747\u6703\u6539\u8B8A\u7D50\u679C\u3002\u7070\u5875\u5C0D\u7269\u7406\u63A5\u89F8\u9084\u53EF\u80FD\u9020\u6210\u7AEF\u9762\u9593\u9699\uFF1B\u5BE6\u969B\u6578\u5B57\u4EE5\u7522\u54C1\u53CA\u914D\u5C0D\u91CF\u6E2C\u70BA\u6E96\u3002",[1,9,14]],["\u63D2\u5165\u640D\u8017\u8207\u56DE\u6CE2\u640D\u8017","IL\uFF1D\u221210 log\u2081\u2080(P\u51FA/P\u5165)\uFF0C\u8D8A\u4F4E\u4EE3\u8868\u7A7F\u904E\u7684\u529F\u7387\u8D8A\u591A\u3002RL\uFF1D\u221210 log\u2081\u2080(P\u53CD/P\u5165)\uFF0C\u8D8A\u9AD8\u4EE3\u8868\u56DE\u5230\u6E90\u982D\u7684\u5149\u8D8A\u5C11\u3002\u7A7A\u6C23\uFF0F\u6750\u6599\u4ECB\u9762\u6703\u53CD\u5C04\uFF0CAR \u934D\u819C\u8207\u9069\u7576\u7AEF\u9762\u5E7E\u4F55\u53EF\u63A7\u5236\u80CC\u53CD\u5C04\u3002\u6A21\u64EC\u5668\u53EA\u7B97\u9644\u52A0\u900F\u904E\u640D\u5931\u3002",[1,9]]],architectures={pluggable:{label:"\u53EF\u63D2\u62D4\u6A21\u7D44",chip:"\u9762\u677F\u6536\u767C\u6A21\u7D44",place:"\u6A5F\u7BB1\u9762\u677F",electrical:"37%",optical:"11%",items:[["\u8A0A\u865F\u8DEF\u5F91","\u4EA4\u63DB ASIC \u2192 \u8F03\u9577 PCB \u96FB\u901A\u9053 \u2192 OSFP\uFF0FQSFP \u985E\u9762\u677F\u6536\u767C\u6A21\u7D44 \u2192 \u524D\u9762\u677F\u5149\u7E96\u3002"],["\u8A2D\u8A08\u91CD\u9EDE","採重定時的模組可在模組端用 DSP 做等化與重定時。線性直驅模組則由主機 SerDes 承擔主要的訊號調整。"],["\u7DAD\u8B77\u754C\u9762","\u6574\u500B\u6536\u767C\u6A21\u7D44\u901A\u5E38\u53EF\u5F9E\u9762\u677F\u66F4\u63DB\uFF0C\u6A21\u7D44\u8207\u4EA4\u63DB ASIC \u7684\u826F\u7387\u53CA\u7DAD\u4FEE\u53EF\u500B\u5225\u7BA1\u7406\u3002"]]},npo:{label:"NPO \u8FD1\u5C01\u88DD\u5149\u5B78",chip:"\u8FD1\u5C01\u88DD\u5149\u5F15\u64CE",place:"ASIC \u9644\u8FD1\u7684\u677F\u4E0A",electrical:"23%",optical:"25%",items:[["\u8A0A\u865F\u8DEF\u5F91","\u4EA4\u63DB ASIC \u2192 \u8F03\u77ED\u7684\u677F\u4E0A\u96FB\u901A\u9053 \u2192 \u9130\u8FD1\u5149\u5F15\u64CE \u2192 \u677F\u5167\u5149\u7E96\u81F3\u9762\u677F\u3002"],["\u8A2D\u8A08\u91CD\u9EDE","\u5149\u5F15\u64CE\u8CBC\u8FD1\u5C01\u88DD\u4EE5\u6E1B\u5C11\u96FB\u640D\uFF1B\u677F\u5167\u5149\u7E96\u3001\u71B1\u8DEF\u5F91\u3001\u9023\u63A5\u5668\u9AD8\u5EA6\u548C\u88DD\u914D\u516C\u5DEE\u9700\u8981\u914D\u5408\u3002"],["\u7DAD\u8B77\u754C\u9762","\u63D2\u5EA7\u5F0F\u548C\u6C38\u4E45\u7D44\u88DD\u7684\u53EF\u66F4\u63DB\u6027\u4E0D\u540C\u3002\u5373\u4F7F\u80FD\u62C6\u5149\u7E96\uFF0C\u4E5F\u8981\u78BA\u8A8D\u662F\u5426\u53EF\u5728\u73FE\u5834\u66F4\u63DB\u5F15\u64CE\u3002"]]},cpo:{label:"CPO \u5171\u5C01\u88DD\u5149\u5B78",chip:"\u5171\u5C01\u88DD\u5149\u5F15\u64CE",place:"\u540C\u4E00\u5C01\u88DD\u5167",electrical:"11%",optical:"37%",items:[["\u8A0A\u865F\u8DEF\u5F91","交換 ASIC → 封裝內短電互連 → 光引擎 → 光纖。FAU 負責對準光纖與耦合器。外置雷射會另外供光。"],["\u8A2D\u8A08\u91CD\u9EDE","短電互連可減輕等化負擔。等化或重定時可由主機 SerDes 或其他接收電路完成，是否配置獨立 DSP 依平台而定。"],["\u7DAD\u8B77\u754C\u9762","\u5916\u7F6E\u96F7\u5C04\u53EF\u4EE5\u662F\u9762\u677F\u53EF\u63DB\u6A21\u7D44\u3002\u6676\u7247\u7AEF\u53EF\u62C6\u63A5\u982D\u53EF\u5229\u65BC\u7D44\u88DD\u8207\u91CD\u5DE5\uFF0C\u66F4\u63DB\u6574\u500B\u5149\u5F15\u64CE\u53D6\u6C7A\u65BC\u6A5F\u69CB\u3002"]]}},
chain = [
  {
    id:"chips", label:"晶片與平台", title:"從交換晶片到光子晶片",
    items:[
      ["交付物","交換 ASIC 分派資料，電子晶片（EIC）負責驅動與接收。光子晶片（PIC）上的調變器和光偵測器負責光電轉換。"],
      ["量產關卡","在晶圓上量測電路速度、波導損耗與光偵測器響應，找出合格晶粒再進行封裝。"],
      ["設計實例","台積電 COUPE 透過 SoIC 整合電子晶片與光子晶片，縮短驅動電路和調變器之間的電連接。"]
    ],
    refs:[3,5,10], link:["拆開 CPO 封裝","#system"],
    suppliers:[
      ["台積電","TSMC · 2330","COUPE 平台","以 SoIC 整合電子與光子晶片。早期平台支援 GC 和 EC，EPIC-BOE 方案採用 GC，方便從晶片表面對接多排 FAU。",[10,64]],
      ["Broadcom","博通","交換 ASIC","Tomahawk 5 提供 51.2 Tb/s 交換容量，透過高速 SerDes 把各路電訊號送往同一封裝上的光引擎。",[17,37,38]],
      ["Marvell","邁威爾","光模組 DSP","在高速光收發模組內處理電訊號。接收端可藉數位等化補償通道失真，再判讀每個符號所帶的資料。",[41,66]],
      ["英特磊","IET-KY · 4971","光偵測器磊晶","以分子束磊晶（MBE）生長光偵測器所需的半導體薄層。吸收層的材料和厚度會影響響應速度與靈敏度。",[66]],
      ["環宇","GCS · 4991","光偵測器代工","承接高速光偵測器（PD）晶圓製程及微透鏡加工。微透鏡把接收光集中到感光區。",[66]],
      ["穩懋","WIN · 3105","化合物半導體代工","提供六吋砷化鎵（GaAs）晶圓製程，把磊晶片加工成光通訊元件，後續再切割、封裝及測試。",[66]],
      ["Hamamatsu","濱松光子","高速光偵測器","在高速光模組的接收端把入射光轉成電流。選型時需一起看響應度、頻寬和暗電流。",[66]],
      ["MACOM","","接收端光晶片","提供高速光偵測器。晶片輸出的小電流要經跨阻放大器（TIA）轉為電壓，兩者間的寄生電容會影響頻寬。",[66]]
    ]
  },
  {
    id:"laser", label:"雷射與供光", title:"把穩定的光送到調變器",
    items:[
      ["交付物","從磷化銦（InP）基板、磊晶與雷射晶粒，到光源模組、供光光纖和監控電路。"],
      ["量產關卡","量測各通道的光功率、波長與雜訊。經過分光和接頭後，最弱的支路也要達到調變器所需的入光功率。"],
      ["兩種光源","外置雷射把連續光送到 PIC 再調變。電吸收調變雷射（EML）則把雷射與調變器整合在同一顆元件上。"]
    ],
    refs:[3,4,11,66], link:["看外置雷射如何供光","#external-laser"],
    suppliers:[
      ["AXT","","磷化銦基板","提供 InP 晶體基板，供後續廠商在表面生長雷射所需的磊晶層。基板缺陷會影響晶粒良率。",[66]],
      ["聯亞光電","LandMark · 3081","雷射磊晶","生長光通訊雷射所需的化合物半導體薄層。發光區的材料組成會影響雷射的工作波長。",[55,66]],
      ["全新光電","VPEC · 2455","光電磊晶代工","提供砷化鎵等光電材料的磊晶製程。晶圓上各處的膜厚與材料組成會影響同批元件的一致性。",[66]],
      ["Lumentum","","雷射晶片","在 NVIDIA 矽光子交換平台的供光環節製造雷射晶片，另有供高速光模組使用的 EML。",[11,66]],
      ["Coherent","","雷射與光隔離器","製作光收發模組用的 EML 與光隔離器。隔離器可抑制接頭等介面反射回雷射的光，幫助穩定輸出。",[66]],
      ["天孚通信","TFC","雷射次模組","在 NVIDIA 供光架構中參與雷射次模組組裝。這一步要讓雷射出光對準後續光路，並維持固定後的耦合效率。",[11]],
      ["光環科技","Truelight · 3234","雷射與光偵測器","提供光通訊發射及接收元件，也參與雷射晶片後段加工。發射端看輸出功率，接收端看光電轉換響應。",[56,66]],
      ["鼎元","Tyntek · 2426","監控光偵測器","監控光二極體取樣雷射輸出，將光功率變成回授電流，供控制電路追蹤溫度或老化造成的漂移。",[66]]
    ]
  },
  {
    id:"coupling", label:"FAU 與耦合", title:"讓每一芯光纖都對準光口",
    items:[
      ["交付物","光纖陣列單元（FAU）固定纖芯的節距與端面。晶片端可搭配反錐形波導、光柵、透鏡或稜鏡。"],
      ["量產關卡","主動對位一邊移動元件一邊量光功率，被動對位靠定位結構。固定後逐芯重測，找出偏移最大的通道。"],
      ["光從哪裡出來？","端面耦合（EC）從晶片側邊出光。光柵耦合（GC）從表面出光，經稜鏡折轉後也能接水平光纖。"]
    ],
    refs:[5,6,36,61,62], link:["比較 GC 與 EC 的廠商案例","#coupling-cases"],
    suppliers:[
      ["大立光","Largan · 3008","GC 光纖陣列","首個商用專案規劃採單排光纖陣列，搭配晶片表面的光柵。後續計畫將自製 FA 與外購的稜鏡微透鏡陣列組裝成 FAU。",[63,65]],
      ["康寧","Corning","玻璃橋與 FAU","Glass Bridge 的 EC 方案將晶片端面對準玻璃內的波導，透過玻璃傳遞光訊號，再銜接光纖陣列。",[19,36,64]],
      ["上詮","FOCI · 3363","透鏡式光纖陣列","ReLFACon 把透鏡陣列與光纖定位結構整合成耐回焊介面。組裝前後可逐芯比對光功率，檢查熱造成的偏移。",[22]],
      ["合聖科技","光聖轉投資","可拆式二維 FAU","展示多排光纖陣列，把通道從一列擴展到平面。重複接合時，需要同時控制行距、列距和端面角度。",[66,67]],
      ["統新光訊","6426","抗反射鍍膜","在 FAU 光學面鍍膜，減少介面反射。另有薄膜濾光片，讓指定波段通過或反射，用於分波和合波。",[66,68]],
      ["波若威","Browave · 3163","合波與分波器件","利用被動光學元件將多個波長合入同一芯光纖，或在接收端分開。通道隔離度會影響相鄰波長的串擾。",[58,66]],
      ["SENKO","","晶片端光纖接頭","與 Lightmatter 展示可拆式光纖介面，讓光纖線組可以和晶片分開裝配。機械定位決定每次接合的重複精度。",[18]],
      ["Lightmatter","","垂直擴束光學","在與 SENKO 的合作方案中，晶片端把出射光束放大，再與可拆接頭耦合，降低微小橫向偏移造成的損耗。",[18]],
      ["Molex","莫仕","可拆式晶粒介面","TeraVERSE 支援晶圓級光學測試，可在回焊後再接上光纖，將高溫組裝和裝纖分成兩道工序。",[15]]
    ]
  },
  {
    id:"connector", label:"接頭與 EBO", title:"讓多芯光纖反覆插拔後仍然對準",
    items:[
      ["交付物","插芯固定光纖與光學面，外殼導引並鎖住接頭。線組廠完成端接，安排各芯的收發順序並保護光纜。"],
      ["量產關卡","逐芯量測插入損耗（IL）和回波損耗（RL），再測試溫濕度、落塵、振動與多次插拔後的變化。"],
      ["介面選型","擴束接頭先放大光束，再跨越接合面。選用不同廠牌的零件時，需比對插芯、外殼、定位結構和極性。"]
    ],
    refs:[1,7,8,9,23], link:["操作接合面容差實驗","#ebo-bench"],
    suppliers:[
      ["3M","","擴束插芯","提供 12 芯與 16 芯 EBO 插芯。插芯內的光學面將每芯光束擴大並導向對側，再由對側聚焦回光纖。",[1,2]],
      ["玉晶光","GSEO · 3406","精密光學製造","與 3M 合作開發 EBO 插芯並進行製造準備。多芯光學面的形狀和相對位置會影響各通道的接收功率。",[1,2]],
      ["住友電工","Sumitomo Electric","多芯 EBO 線組","將 3M 擴束插芯整合成 12 芯或 16 芯光纖線組。配線時要一起核對芯數、極性與兩端的接頭配置。",[8]],
      ["Rosenberger","","EBO MPE 接頭","把非接觸式擴束插芯裝入接頭外殼，透過外殼的導引和鎖定機構，維持兩側光學面的相對位置。",[9]],
      ["Molex","莫仕","VersaBeam 系列","提供資料中心用的多芯擴束光纖接頭。接合面放大光斑，讓相同大小的灰塵擋住較少比例的光功率。",[52]],
      ["US Conec","","PRIZM TMT 插芯","把擴束插芯整合到 MMC 高密度接頭，用於密集面板、批次插接及盲插，減少逐芯操作。",[23,24]],
      ["藤倉","Fujikura","擴束插芯製造合作","參與 PRIZM 多來源製造協議，與其他參與廠商採用共同的插芯設計，讓線組廠有多個供應來源。",[24]],
      ["康寧","Corning","多芯接頭介面","參與 PRIZM 擴束插芯多來源協議。這項工作位於可插拔接合面，與晶片側的玻璃橋分屬兩個位置。",[24,64]],
      ["光聖","EZconn · 6442","高密度配線","提供高芯數光纜與配線卡匣，把主幹纜線分配到機櫃和設備。規劃時要兼顧面板密度、彎曲半徑和維修空間。",[67]]
    ]
  },
  {
    id:"test", label:"封裝與測試", title:"從晶圓到光引擎，分段找出不良",
    items:[
      ["交付物","封裝載板、光電晶粒組裝、晶圓探針台、測試治具，以及完成測試的光引擎或光收發模組。"],
      ["量產關卡","先篩選晶圓上的光電元件，組裝後重測耦合損耗、誤碼率和溫度漂移，追查哪一道工序造成變化。"],
      ["為什麼分段測？","先測晶粒，再接光纖，可減少把良好的雷射、光纖和載板組裝到故障晶粒上的機會。"]
    ],
    refs:[5,11,12,15], link:["看玻璃通孔製程","#tgv"],
    suppliers:[
      ["矽品","SPIL · 日月光投控","多晶片模組封測","參與 NVIDIA 矽光子交換平台的多晶片模組封裝與測試。組裝後需檢查晶粒互連和整體訊號路徑。",[11]],
      ["Intel","英特爾","玻璃核心基板","展示用於先進封裝的玻璃核心基板。金屬化通孔連接上下兩面的電路，玻璃則提供平坦的支撐面。",[21,43]],
      ["旺矽","MPI · 6223","晶圓探針台","晶圓探針台將待測晶粒移到探針下方。矽光子測試還需對準光纖，才能在施加電訊號時量到光學響應。",[5,59]],
      ["穎崴","WinWay · 6515","測試座與探針卡","晶圓階段以探針卡接觸焊墊，封裝後改用測試座。光電聯測還需留出光纖靠近耦合器的空間。",[69]],
      ["聯鈞","3450","光晶片封裝","將光通訊晶粒固定、接線並測試。封裝須同時維持電接點導通、出光位置穩定及散熱路徑。",[66]],
      ["惠特","FitTech · 6706","光電元件測試","參與光通訊晶片的封測環節。量測時可在相同驅動條件下比較元件輸出，將性能接近的晶粒分組。",[66]],
      ["台表科","TSMT · 6278","模組電路板組裝","以表面黏著技術（SMT）將電子元件貼裝到模組電路板上。回焊後要檢查焊點、供電和高速電路。",[66]]
    ]
  },
  {
    id:"systems", label:"交換器與機櫃", title:"把光埠接進機櫃和資料中心",
    items:[
      ["交付物","交換器、光收發模組、面板接頭、機櫃跳線，以及連接機櫃的主幹光纜。"],
      ["量產關卡","驗證整機散熱、埠對埠誤碼率和光功率餘裕，也要預留插拔空間並控制線纜彎曲半徑。"],
      ["部署實例","Microsoft 在 Azure 資料中心導入擴束接頭。AWS 也公布擴大採用 EBO 的計畫，應用在大量光纖的裝配與維護。"]
    ],
    refs:[11,25,26,38,50], link:["跟著封包走出交換器","#map"],
    suppliers:[
      ["NVIDIA","輝達","矽光子交換器","Spectrum-X Ethernet 與 Quantum-X InfiniBand 平台把光引擎靠近交換晶片，縮短高速電通道，再用光纖接往其他設備。",[11]],
      ["Broadcom","博通","Bailly 交換器","把 8 顆 6.4 Tb/s 光引擎與 Tomahawk 5 共封裝，經機內光纖引出 128 個 400G FR4 光埠，外置雷射可從面板更換。",[17,37,38,39]],
      ["鴻海","Foxconn · 2317","交換器系統整合","參與 NVIDIA 矽光子交換器的系統整合。機箱內須一併安排光纖走線、風道、面板和可維修模組的位置。",[11]],
      ["思科","Cisco","可插拔光模組","400GBASE-FR4 模組以四個波長共用一芯發射光纖，另一芯負責接收。搭配標準單模光纖可傳輸 2 公里。",[47,48]],
      ["華星光","LuxNet · 4979","光收發次模組","將發射或接收元件組成光學次模組，再交由模組廠整合電路與對外光纖介面。",[57,66]],
      ["前鼎光電","APAC · 4908","光纖收發模組","提供設備端的可插拔光收發模組，負責在主機電介面與光纖之間轉換訊號。配對時要核對速率、波長和距離。",[60]],
      ["AOI","Applied Optoelectronics","資料中心光模組","製作高速乙太網路光收發模組，並整合自製雷射元件。發射端的各通道要和接收端的波長與功率範圍匹配。",[66]],
      ["光聖","EZconn · 6442","機櫃光纖配線","以高芯數光纜和配線卡匣連接機櫃，集中管理從設備面板到主幹光纜的分支，方便追查和替換單一路徑。",[67]]
    ]
  }
],
industryNotes=[["\u4E00\u500B\u53EF\u62C6\u63A5\u982D\u70BA\u4EC0\u9EBC\u5F71\u97FF\u826F\u7387\uFF1F","\u793A\u610F\uFF1A16 \u500B\u901A\u9053\u82E5\u5404\u6709 99% \u7684\u7368\u7ACB\u5408\u683C\u7387\uFF0C\u5168\u90E8\u901A\u904E\u7D04\u70BA 0.99\xB9\u2076\uFF1D85.1%\u3002\u5BE6\u969B\u7F3A\u9677\u53EF\u80FD\u5F7C\u6B64\u76F8\u95DC\uFF1B\u826F\u7387\u4E5F\u53D6\u6C7A\u65BC\u898F\u683C\u548C\u91CD\u5DE5\u65B9\u5F0F\u3002\u53EF\u62C6\u4ECB\u9762\u8B93\u554F\u984C\u66F4\u5BB9\u6613\u5B9A\u4F4D\u5728\u5C01\u88DD\u3001\u5149\u5F15\u64CE\u6216\u7DDA\u7D44\u3002",[5,12,15]],["\u600E\u9EBC\u62C6\u5149\u529F\u7387\u9810\u7B97\uFF1F","TX \u5E73\u5747\u529F\u7387\u8207 RX \u6700\u4F4E\u9700\u6C42\u7684\u5DEE\u662F\u7C21\u5316\u7684\u53EF\u7528\u9810\u7B97\u3002\u4F8B\uFF1A\u5DEE 5.0 dB\uFF0C\u5169\u500B\u63A5\u9EDE\u5171 1.2 dB\u3001\u5149\u7E96 0.8 dB\u3001\u5176\u4ED6\u548C\u5DE5\u7A0B\u9810\u7559 1.5 dB\uFF0C\u5269 1.5 dB\u3002\u5BE6\u969B\u9023\u7DDA\u898F\u683C\u9808\u7528\u76F8\u7B26\u7684\u529F\u7387\u6307\u6A19\uFF0C\u4E26\u7D0D\u5165\u53CD\u5C04\u3001\u8272\u6563\u3001\u8001\u5316\u3001\u6EAB\u5EA6\u8207\u8AA4\u78BC\u5BB9\u9650\u3002",[1,3,13]],["\u600E\u9EBC\u8B80\u9001\u6A23\u3001\u9A57\u8B49\u8207\u91CF\u7522\uFF1F","\u9001\u6A23\u6E2C\u529F\u80FD\uFF0C\u9A57\u8B49\u770B\u6027\u80FD\u3001\u74B0\u5883\u53CA\u914D\u5C0D\uFF0C\u8A66\u7522\u770B\u7BC0\u62CD\u3001\u91CD\u5DE5\u3001\u826F\u7387\u548C\u4E00\u81F4\u6027\uFF0C\u91CF\u7522\u5247\u8981\u6709\u6301\u7E8C\u7684\u6279\u6B21\u4EA4\u4ED8\u3002",[2,7,8]]],glossary=[["LC 光纖接頭","小型光纖接頭。雙工 LC 的兩個纖芯分別供發射與接收。"],["400GBASE-FR4","單模雙纖的 400G 乙太網路光介面，同一方向由四個波長合波。"],["TGV／RDL","玻璃通孔／重佈線。金屬化 TGV 提供垂直導通，RDL 在平面上重排接點。"],["CPO","Co-Packaged Optics\uFF5C\u5149\u5F15\u64CE\u8207\u4E3B\u6676\u7247\u5171\u5C01\u88DD\u3002"],["NPO","Near-Packaged Optics\uFF5C\u5149\u5F15\u64CE\u914D\u7F6E\u5728\u4E3B\u6676\u7247\u5C01\u88DD\u9644\u8FD1\u3002"],["EBO","Expanded Beam Optics\uFF5C\u653E\u5927\u4E26\u8FD1\u4F3C\u6E96\u76F4\u5149\u675F\u7684\u5149\u4ECB\u9762\u3002"],["PIC\uFF0FEIC","\u5149\u5B50\u7A4D\u9AD4\u96FB\u8DEF\uFF0F\u96FB\u5B50\u7A4D\u9AD4\u96FB\u8DEF\uFF0C\u5206\u5225\u8655\u7406\u5149\u8DEF\u8207\u96FB\u8DEF\u3002"],["FA／FAU","Fiber Array 指光纖陣列。Fiber Array Unit 是固定光纖、控制節距與端面位置的組件，整合範圍依產品而異。"],
["EC","Edge Coupler，端面耦合器。讓光經晶片側邊的波導端面進出。"],
["GC","Grating Coupler，光柵耦合器。利用光柵繞射，讓光在晶片波導與表面外的光路之間傳遞。"],
["SSC","Spot Size Converter，模場尺寸轉換器。可用反錐形波導調整光斑大小，改善光纖與晶片間的耦合。"],
["MLA","Microlens Array，微透鏡陣列。可逐通道準直或聚焦光束。"],
["PMLA","整合稜鏡的微透鏡陣列。稜鏡改變光束方向，微透鏡逐通道調整光束，便於水平放置的光纖對準晶片表面的光柵。"],["Ferrule\uFF0F\u63D2\u82AF","\u7DAD\u6301\u55AE\u82AF\u6216\u591A\u82AF\u5149\u7E96\u8207\u63A5\u5408\u9762\u5B9A\u4F4D\u7684\u7CBE\u5BC6\u90E8\u4EF6\u3002"],["MFD\uFF0F\u6A21\u5834\u76F4\u5F91","\u55AE\u6A21\u5149\u5834\u5BEC\u5EA6\u3002\u6B64\u8655\u4F7F\u7528\u9AD8\u65AF\u5F37\u5EA6\u964D\u5230 1/e\xB2 \u7684\u76F4\u5F91\u3002"],["IL\uFF0FRL","\u63D2\u5165\u640D\u8017\uFF0F\u56DE\u6CE2\u640D\u8017\uFF0C\u5206\u5225\u63CF\u8FF0\u901A\u904E\u8207\u53CD\u5C04\u7684\u529F\u7387\u3002"],["ELS\uFF0FELSFP","\u5916\u7F6E\u96F7\u5C04\u5149\u6E90\uFF0F\u9762\u677F\u53EF\u63D2\u62D4\u5F0F\u5916\u7F6E\u96F7\u5C04\u898F\u683C\u3002"],["PAM4\uFF0FWDM","\u56DB\u96FB\u5E73\u8ABF\u8B8A\uFF0F\u6CE2\u5206\u591A\u5DE5\u3002\u5206\u5225\u63D0\u9AD8\u6BCF\u7B26\u865F\u4F4D\u5143\u6578\u53CA\u55AE\u7E96\u6CE2\u9577\u6578\u3002"],["TIA／SerDes","跨阻放大器／序列器與解序列器。"],["ADC／DSP","類比數位轉換器／數位訊號處理器。在採數位接收的系統中，ADC 取樣，DSP 做等化與符號判決。"],["AR\uFF0FTIR","\u6297\u53CD\u5C04\u934D\u819C\uFF0F\u5168\u5167\u53CD\u5C04\uFF0C\u5206\u5225\u7528\u65BC\u63A7\u5236\u53CD\u5C04\u53CA\u5F15\u5C0E\u5149\u675F\u3002"]];sources.push(["Corning\uFF5CCPO \u73BB\u7483\u57FA\u677F\u7814\u7A76","\u539F\u59CB\u7814\u7A76\u3002\u73BB\u7483\u57FA\u677F\u4E0A\u7684\u91D1\u5C6C RDL\u3001\u96FB\u6027 TGV \u8207\u96E2\u5B50\u4EA4\u63DB\u5149\u6CE2\u5C0E\u3002","https://imapsource.org/api/v1/articles/74749-glass-substrate-for-co-packaged-optics.pdf"],["Micromachines\uFF5CCPO \u5149\u96FB\u7570\u8CEA\u6574\u5408","\u7570\u8CEA\u5C01\u88DD\u3001\u73BB\u7483\u4E92\u9023\u3001\u96E2\u5B50\u4EA4\u63DB\u8207\u96F7\u5C04\u76F4\u5BEB\u6CE2\u5C0E\u7684\u7814\u7A76\u56DE\u9867\u3002","https://pmc.ncbi.nlm.nih.gov/articles/PMC12471338/"],["Intel\uFF5C\u73BB\u7483\u6838\u5FC3\u57FA\u677F","\u5148\u9032\u96FB\u5B50\u5C01\u88DD\u7684\u73BB\u7483\u6838\u5FC3\u6E2C\u8A66\u677F\u8207\u6280\u8853\u767C\u5C55\u3002","https://www.intel.com/content/www/us/en/newsroom/news/intel-unveils-industry-leading-glass-substrates.html"],["\u4E0A\u8A6E FOCI\uFF5CReLFACon","\u53EF\u8010\u56DE\u710A\u7684\u900F\u93E1\u5F0F\u5149\u7E96\u9663\u5217\u9023\u63A5\u5668\u7522\u54C1\u3002","https://www.foci.com.tw/ReLFACon_news"],["US Conec\uFF5CPRIZM TMT","\u64F4\u675F\u63D2\u82AF\u8207 MMC \u9AD8\u5BC6\u5EA6\u63A5\u982D\u3001\u6279\u6B21\u63D2\u63A5\u53CA\u76F2\u63D2\u65B9\u6848\u3002","https://www.usconec.com/featured-products/prizm-tmt"],["US Conec \u7B49\uFF5CPRIZM \u591A\u4F86\u6E90\u5408\u4F5C","US Conec\u3001Corning\u3001Fujikura\u3001Sumitomo Electric Lightwave \u7684\u516C\u958B\u5354\u8B70\u3002","https://www.usconec.com/media/h4zopm3k/us-conec-corning-fujikura-and-sumitomo-electric-joint-press-release_3-11-2026_final.pdf"],["3M\uFF5CAWS \u5149\u4E92\u9023\u5408\u4F5C","2026-10-21\u3002AWS \u516C\u544A\u64F4\u5927\u5408\u4F5C\u8207\u6295\u5165 EBO \u6280\u8853\u3002","https://news.3m.com/2026-10-21-3M-and-AWS-collaborate-to-advance-optical-connectivity-innovation"],["3M\uFF5CMicrosoft \u5149\u4E92\u9023\u5408\u4F5C","2026-07-15\u3002\u516C\u544A Microsoft \u5C0E\u5165 3M EBO\u3002","https://news.3m.com/2026-07-15-3M-and-Microsoft-announce-strategic-partnership-to-advance-AI-data-center-infrastructure-and-enterprise-transformation"],["3M\uFF5CEBO \u7522\u80FD\u6295\u8CC7","2026-03-16\u3002\u7F8E\u570B\u88FD\u9020\u64F4\u7522\u8A08\u756B\uFF0C\u898F\u5283\u7522\u80FD\u8D85\u904E\u539F\u5148\u5169\u500D\u3002","https://news.3m.com/2026-03-16-3M-announces-capacity-investment-for-Expanded-Beam-Optical-EBO-production"],["3M\uFF5C2026 \u7B2C\u4E09\u5B63\u6CD5\u8AAA","\u516C\u53F8\u6CD5\u8AAA\u6D3B\u52D5\u9801\u8207\u97F3\u8A0A\u5165\u53E3\uFF0CEBO \u5E02\u5834\u8207\u71DF\u6536\u5C55\u671B\u4F86\u81EA\u554F\u7B54\u3002","https://investors.3m.com/news-events/events-presentations/detail/20261020-q3-2026-earnings-conference-call"],["3M \u6CD5\u8AAA\u9010\u5B57\u7A3F\uFF5CEBO \u554F\u7B54","\u7B2C\u4E09\u65B9\u9010\u5B57\u7A3F\u3002\u53EF\u641C\u5C0B EBO\uFF0C\u6838\u5C0D 2026\uFF0F2027 \u71DF\u6536\u8207 2028 TAM \u7684\u53E3\u5F91\u3002","https://bullfincher.io/companies/3m-company/earnings-call/fy2026-q3"],["LightCounting\uFF5C2025 \u5E74\u672B CPO \u9810\u6E2C","CPO \u5149\u5F15\u64CE\u91D1\u984D\u3001\u57E0\u6578\uFF0C\u6DB5\u84CB scale-up \u548C scale-out\u3002","https://www.lightcounting.com/newsletter/en/december-2025-aocs-dacs-linear-drive-pluggable-and-co-packaged-optics-320"],["LightCounting\uFF5C2026 \u5E74 5 \u6708\u7522\u696D\u5C55\u671B","NPO\uFF0FCPO \u63A1\u7528\u5047\u8A2D\u3001\u5149\u6676\u7247\u5404\u6750\u6599\u5E73\u53F0\u53CA\u66F4\u5EE3\u7684\u5149\u4E92\u9023\u7522\u54C1\u7BC4\u570D\u3002","https://mail.lightcounting.com/newsletter/en/may-2026-silicon-photonics-lpolro-and-npocpo-377"],["\u6E2F\u4EA4\u6240\u516C\u958B\u8AAA\u660E\u66F8\uFF5CFrost & Sullivan","\u767C\u884C\u4EBA\u59D4\u8A17\u7814\u7A76\u4E2D\u7684 CPO\uFF0FNPO \u5168\u7403\u92B7\u552E\u984D\u9810\u4F30\uFF0C\u898B\u7522\u696D\u6982\u6CC1\u5370\u5237\u9801 99\u3002","https://www.hkexnews.hk/listedco/listconews/sehk/2026/0618/2026061800079.pdf#page=108"],["\u6C38\u8C50\u91D1\u8B49\u5238\u8C50\u96F2\u5B78\u5802\uFF5C\u7389\u6676\u5149\u8207 EBO","2026-12-10 \u66F4\u65B0\u3002\u6295\u8CC7\u5165\u80A1\u3001\u7522\u696D\u7AF6\u722D\u8207\u653E\u91CF\u5C55\u671B\u7684\u53F0\u7063\u5831\u5C0E\u3002","https://www.sinotrade.com.tw/richclub/hotstock/%E7%8E%89%E6%99%B6%E5%85%89-3406-3M-%E7%A0%B8-48-%E5%84%84%E5%85%A5%E8%82%A1-EBO-%E6%93%B4%E6%9D%9F%E5%85%89%E5%AD%B8-2027-%E6%94%BE%E9%87%8F-AI%E8%B3%87%E6%96%99%E4%B8%AD%E5%BF%83%E5%85%89%E7%BA%96%E6%8E%A5%E9%A0%AD%E6%96%B0%E5%95%86%E6%A9%9F%E8%A7%A3%E6%9E%90-%E7%94%A2%E6%A5%AD%E7%86%B1%E8%A9%B1-6b17978b21692a00c719f0de"],["MoneyDJ\uFF5C\u8F49\u8F09\u7389\u6676\u5149\u91CD\u5927\u8A0A\u606F","\u516C\u544A\u7684\u79C1\u52DF\u5B9A\u50F9\u3001\u80A1\u6578\u8207\u61C9\u52DF\u4EBA\u3002","https://www.moneydj.com/KMDJ/News/NewsViewer.aspx?a=a2351287-43d4-4398-bb6c-970c2f15d243"],["Corning\uFF5CBroadcom Bailly \u5408\u4F5C","Corning \u516C\u958B\u8AAA\u660E\u70BA Bailly \u4F9B\u61C9\u5149\u5B78\u5143\u4EF6\u3002","https://www.corning.com/worldwide/en/about-us/news-events/news-releases/2025/05/corning-collaborates-with-broadcom-to-accelerate-ai-data-center-processing-capacity.html"],["Corning\uFF5C\u5149\u7E96\u9663\u5217\u55AE\u5143","\u7CBE\u5BC6\u5B9A\u4F4D\u3001\u5FAE\u5149\u5B78\u3001\u53EF\u62C6\u5F0F FAU \u8207\u7E96\u5C0D\u6676\u7247\u7522\u54C1\u3002","https://www.corning.com/oem-solutions/worldwide/en/home/products-solutions/optical-communication-components/fiber-arrays.html"],["Broadcom\uFF5CBCM78909 \u7522\u54C1\u7C21\u4ECB","51.2 Tb/s\u3001100G SerDes \u8207 400G FR4 \u9023\u63A5\u7684\u5BE6\u54C1\u898F\u683C\u3002","https://docs.broadcom.com/doc/BCM78909-PB"]);
const marketCards=[["CPO \u5149\u5F15\u64CE","US$100 \u5104","2030E \xB7 LightCounting \xB7 \u5168\u7403 CPO \u5F15\u64CE",[30]],["CPO\uFF0FNPO \u5408\u8A08","RMB 2,042 \u5104","2030E \xB7 Frost & Sullivan \xB7 \u5168\u7403\u92B7\u552E\u984D",[32]],["EBO \u53EF\u670D\u52D9\u5E02\u5834","\u7D04 US$20 \u5104","2028 \u5E74\u524D\u5F8C \xB7 3M \u7BA1\u7406\u5C64\u4F30\u8A08",[28,29]]],marketDrivers=[["\u57E0\u6578\u8207\u63A1\u7528\u7387","CPO \u5F15\u64CE\u6536\u5165\u53D7\u6BCF\u53F0\u8A2D\u5099\u7684\u5149\u57E0\u6578\u3001\u4EA4\u63DB\u5BB9\u91CF\u3001\u7CFB\u7D71\u51FA\u8CA8\u8207 CPO \u6EF2\u900F\u7387\u5F71\u97FF\u3002LightCounting \u5728 2026 \u5E74 5 \u6708\u7684\u5C55\u671B\u4E2D\uFF0C\u5047\u8A2D 2030\u20132031 \u5E74\u50C5 10\u201315% \u7684 scale-up \u4E92\u9023\u8F49\u7528 NPO\uFF0FCPO\uFF1B\u8DE8\u6A5F\u6AC3\u5C0E\u5165\u548C\u55AE\u6AC3\u5167\u7684\u9285\u7DDA\u53D6\u6368\u6703\u5F71\u97FF\u60C5\u5883\u3002",[30,31]],["EBO \u9069\u7528\u63A5\u9EDE\u6709\u591A\u5EE3","\u4E00\u500B\u5149\u57E0\u53EF\u80FD\u7D93\u904E\u591A\u500B\u53EF\u62C6\u63A5\u5408\u9EDE\uFF0C\u4E5F\u53EF\u80FD\u63A1\u56FA\u5B9A\u5C3E\u7E96\u3002\u8981\u4F30\u63D2\u82AF\u9700\u6C42\uFF0C\u61C9\u9010\u6BB5\u6578\u677F\u5167\u3001\u9762\u677F\u3001\u6A5F\u6AC3\u8207\u914D\u7DDA\u67B6\u7684\u63A5\u9EDE\uFF0C\u518D\u4E58\u4E0A\u64F4\u675F\u63A1\u7528\u7387\u548C\u6BCF\u63A5\u9EDE\u4F7F\u7528\u7684\u63D2\u82AF\u6216\u7DDA\u7D44\u6578\uFF1B\u66F4\u591A\u5149\u57E0\u4E5F\u53EF\u80FD\u88AB\u66F4\u9AD8\u5BC6\u5EA6\u8207 WDM \u90E8\u5206\u62B5\u6D88\u3002",[3,7,8,23]],["\u71DF\u6536\u9084\u8981\u7D93\u904E\u4F9B\u61C9\u93C8\u5206\u914D","TAM \u662F\u53EF\u670D\u52D9\u91D1\u984D\u3002\u55AE\u4E00\u96F6\u4EF6\u5546\u6536\u5165\u53D6\u6C7A\u65BC\u80FD\u4EA4\u4ED8\u54EA\u4E9B\u96F6\u4EF6\u3001\u5408\u683C\u6279\u6B21\u7684\u4EA4\u4ED8\u91CF\u3001\u6BCF\u4EF6\u50F9\u683C\u8207\u5BA2\u6236\u5206\u914D\u3002\u64F4\u7522\u516C\u544A\u63CF\u8FF0\u8A2D\u8A08\u7522\u80FD\uFF0C\u5BE6\u969B\u4EA4\u8CA8\u53E6\u53D7\u9A57\u8B49\u3001\u826F\u7387\u3001\u9700\u6C42\u8207\u8A2D\u5099\u5230\u4F4D\u5F71\u97FF\u3002",[2,27,28,29,33]]];glossary.push(["ASIC","\u7279\u5B9A\u61C9\u7528\u7A4D\u9AD4\u96FB\u8DEF\u3002\u4EA4\u63DB ASIC \u7528\u65BC\u9AD8\u901F\u5C01\u5305\u8F49\u9001\u3002"],["RDL\uFF0FBGA","\u91CD\u5E03\u7DDA\u5C64\uFF0F\u7403\u67F5\u9663\u5217\u3002\u628A\u6676\u7247\u63A5\u9EDE\u6247\u51FA\uFF0C\u4E26\u5C07\u5C01\u88DD\u63A5\u4E0A\u4E3B\u677F\u3002"],["TGV\uFF0FTSV","\u73BB\u7483\u901A\u5B54\uFF0F\u77FD\u901A\u5B54\u3002\u91D1\u5C6C\u5316\u5F8C\u53EF\u8B93\u96FB\u8DEF\u7A7F\u904E\u57FA\u6750\u3002"],["TIM","\u5C0E\u71B1\u4ECB\u9762\u6750\u6599\uFF0C\u586B\u88DC\u6676\u7247\u8207\u6563\u71B1\u7D50\u69CB\u9593\u7684\u5FAE\u5C0F\u9593\u9699\u3002"],["PDK","\u88FD\u7A0B\u8A2D\u8A08\u5957\u4EF6\uFF0C\u63D0\u4F9B\u8A2D\u8A08\u6240\u9700\u7684\u5143\u4EF6\u6A21\u578B\u3001\u7248\u5716\u898F\u5247\u8207\u6AA2\u67E5\u5DE5\u5177\u3002"],["BER\uFF0FFEC","\u8AA4\u78BC\u7387\uFF0F\u524D\u5411\u932F\u8AA4\u66F4\u6B63\u3002\u7528\u4F86\u63CF\u8FF0\u50B3\u8F38\u932F\u8AA4\u8207\u88DC\u6551\u80FD\u529B\u3002"],["CW\uFF0FPD","\u9023\u7E8C\u6CE2\u5149\u6E90\uFF0F\u5149\u5075\u6E2C\u5668\u3002\u5206\u5225\u4F9B\u61C9\u8F09\u5149\u3001\u5C07\u63A5\u6536\u5149\u8F49\u6210\u96FB\u6D41\u3002"],["TAM\uFF0FCAGR","\u53EF\u670D\u52D9\u7E3D\u5E02\u5834\uFF0F\u5E74\u8907\u5408\u6210\u9577\u7387\u3002\u5404\u81EA\u53D6\u6C7A\u65BC\u53E3\u5F91\u3001\u57FA\u671F\u8207\u5047\u8A2D\u3002"]),sources.push(["Broadcom\uFF5CBailly \u539F\u5EE0\u767C\u5E03","Tomahawk 5\u3001SCIP \u5149\u5F15\u64CE\u3001BFC\u3001\u96D9\u5DE5 LC\u3001\u7A7A\u51B7\u548C\u53EF\u63DB\u5916\u7F6E\u96F7\u5C04\u3002","https://investors.broadcom.com/news-releases/news-release-details/broadcom-delivers-industrys-first-512-tbps-co-packaged-optics"],["ECOC\uFF0FOCP\uFF5C\u8D85\u5927\u578B\u8CC7\u6599\u4E2D\u5FC3\u7684 CPO \u5BE6\u6A5F\u8A55\u4F30","Bailly \u4EA4\u63DB\u5668\u7684 4RU \u5E73\u53F0\u3001128 \u500B FR4 \u57E0\u3001\u5916\u7F6E\u96F7\u5C04\u3001\u6563\u71B1\u8207\u53EF\u9760\u5EA6\u5BE6\u6E2C\u3002","https://ocp-all.groups.io/g/OCP-SROI/attachment/371/0/ECOC_2025_CPO_Final.pdf"],["Keysight\uFF5CAI \u57FA\u790E\u8A2D\u65BD\u4E94\u500B\u64F4\u5C55\u5C64\u7D1A","\u5F9E\u6676\u7247\u5167\u4E92\u9023\u5230\u5340\u57DF\u4E92\u9023\u3001\u908A\u7DE3\u904B\u7B97\u8207\u975E\u5730\u9762\u7DB2\u8DEF\u3002","https://www.keysight.com/blogs/en/inds/ai/ai-infrastructure-scaling-domains"],["Marvell\uFF5CAI Scale-Up \u4E92\u9023\u67B6\u69CB","\u77ED\u8DDD\u9285\u7E9C\u3001\u5171\u5C01\u88DD\u9285\u8207\u8DE8\u6A5F\u6AC3\u5149\u93C8\u8DEF\u7684\u8A2D\u8A08\u53D6\u6368\u3002","https://www.marvell.com/ai-data-center/scale-up.html"],["Broadcom\uFF5CScale-Across \u7DB2\u8DEF","\u8DE8\u6A5F\u6AC3\u4EA4\u63DB\u67B6\u69CB\u8207\u8DE8\u5834\u7AD9\u5149\u4E92\u9023\u3002","https://www.broadcom.com/topics/what-is-scale-across-networking-for-ai-clusters"],["Fraunhofer ISIT\uFF5CTGV \u8207 3D \u6574\u5408","\u901A\u5B54\u52A0\u5DE5\u3001LIDE\u3001\u91D1\u5C6C\u5316\u3001\u71B1\u81A8\u8139\u5DEE\u8207\u53EF\u9760\u5EA6\u3002","https://www.isit.fraunhofer.de/en/3d-microsystem-sensing---actuating/tgv-for-3d-integration.html"],["Micromachines\uFF5CTGV \u88FD\u7A0B\u8207\u53EF\u9760\u5EA6\u56DE\u9867","\u6253\u5B54\u3001\u934D\u7A2E\u5B50\u5C64\u3001\u9285\u586B\u5B54\u3001\u71B1\u61C9\u529B\u53CA\u7F3A\u9677\u3002","https://pmc.ncbi.nlm.nih.gov/articles/PMC13303985/"],["IOP\uFF5C\u73BB\u7483\u901A\u5B54\u91CF\u6E2C\u56DE\u9867","\u91CF\u6E2C\u5165\u53E3\u8207\u51FA\u53E3\u3001\u5B54\u5167\u8F2A\u5ED3\u3001\u6B98\u7559\u61C9\u529B\u3001\u88C2\u7D0B\u548C\u9285\u51F8\u8D77\u3002","https://iopscience.iop.org/article/10.1088/1361-6501/aebdbb"],["Nokia\uFF5C\u8DE8\u5834\u7AD9\u76F8\u5E72\u5149\u50B3\u8F38","\u76F4\u6AA2\u8207\u76F8\u5E72\u5149\u7684\u8DDD\u96E2\u548C\u8DE8\u5834\u7AD9\u61C9\u7528\u3002","https://www.nokia.com/blog/scale-across-networking-unlocking-ai-factory-scale-with-optical-innovation/"],["Cisco\uFF5C400G QSFP-DD \u6A21\u7D44\u898F\u683C","400GBASE\u2011FR4 \u55AE\u6A21\u96D9\u7E96\u3001\u56DB\u6CE2\u9577\u8207\u6700\u9060 2 km \u7684\u5BE6\u4F5C\u898F\u683C\u3002","https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-743172.html"],["TIA FOTC\uFF5C400GBASE-FR4","IEEE 400GBASE-FR4 \u7684\u56DB\u500B\u6A19\u7A31\u6CE2\u9577\u3001PAM4\u3001\u96D9\u7E96\u548C\u8DDD\u96E2\u3002","https://www.tiafotc.org/ieee-802-3-ethernet-standards-update/singlemode-standards-update/400gbase-fr4/"],["UCIe Consortium\uFF5C\u898F\u683C\u7D22\u5F15","\u6676\u7C92\u9593\u96FB\u6027\u5BE6\u9AD4\u5C64\u3001\u5354\u5B9A\u8207\u4E92\u901A\u6E2C\u8A66\u898F\u683C\u3002","https://www.uciexpress.org/specifications"],["Microsoft\uFF5CAzure \u516C\u958B EBO \u5408\u4F5C","Microsoft \u516C\u544A\u63D0\u53CA Azure \u90E8\u7F72\u65B9\u5411\uFF0C\u4EE5\u53CA\u8CC7\u6599\u4E2D\u5FC3\u74B0\u5883\u7684\u65E9\u671F\u4F7F\u7528\u3002","https://news.microsoft.com/source/2026/07/15/3m-and-microsoft-announce-strategic-partnership-to-advance-ai-data-center-infrastructure-and-enterprise-transformation/"],["3M\uFF5CEBO \u9AD8\u5BC6\u5EA6\u8CC7\u6599\u4E2D\u5FC3\u73FE\u5834\u8A66\u88DD","\u533F\u540D\u8D85\u5927\u898F\u6A21\u5BA2\u6236\u55AE\u6B21\u8A66\u88DD\uFF1B320 \u500B EBO \u63D2\u982D\u7684\u5B89\u88DD\u8207\u6E2C\u8A66\u7D50\u679C\u3002","https://multimedia.3m.com/mws/media/2108265O/case-study-more-speed-and-less-cost-at-hyperscale-3m-expanded-beam-optical-ebo-connectors.pdf"],["Molex\uFF5CVersaBeam EBO \u7522\u54C1\u516C\u544A","\u7528\u65BC\u8CC7\u6599\u4E2D\u5FC3\u7684\u591A\u82AF\u64F4\u675F\u5149\u7E96\u63A5\u982D\u7CFB\u5217\u3002","https://www.molex.com/en-us/news/molex-announces-versabeam-expanded-beam-optical-interconnect-solutions"],["EBO MSA\uFF5C2026 \u5E74 11 \u6708\u53C3\u8207\u540D\u55AE","\u7522\u696D\u4E92\u901A\u5354\u8B70\u8207\u7C3D\u7F72\u540D\u55AE\uFF0C\u5305\u542B Meta\u3001Oracle\u3001NVIDIA \u7B49\u3002","https://ebomsa.org/assets/pdf/EBO_MSA_Agreement_v4_members_Nov2026.pdf"]);const journeySteps=[
  {
    "key": "asic",
    "label": "交換晶片",
    "kind": "機櫃 A · 封裝俯視",
    "title": "ASIC 選出目的埠",
    "body": "Tomahawk 5 將乙太網路封包排到一個 400G 埠。圖中只追蹤八顆光引擎中的一顆，以及它服務的其中一埠。",
    "tags": [
      [
        "交換容量",
        "51.2 Tb/s"
      ],
      [
        "光引擎",
        "8 × 6.4 Tb/s"
      ]
    ],
    "detail": "SerDes 將資料送入高速電通道。每顆引擎以標稱容量換算對應 16 個 400G 埠。",
    "refs": [
      17,
      37,
      38,
      39
    ],
    "duration": 8500
  },
  {
    "key": "electrical",
    "label": "短電互連",
    "kind": "機櫃 A · 封裝剖面",
    "title": "電訊號穿過短互連",
    "body": "資料沿封裝內的高速電連接，從 ASIC 到光引擎的電子晶片。這是 CPO 縮短的那段路。",
    "tags": [
      [
        "資料路徑",
        "ASIC → EIC"
      ],
      [
        "選配構型",
        "玻璃核心／TGV"
      ]
    ],
    "detail": "虛線剖面示範金屬化的玻璃通孔（TGV）如何接通基板上下層。光若走玻璃波導，使用的是另外設計的光路。",
    "refs": [
      3,
      19,
      38,
      43
    ],
    "link": [
      "看 TGV 製程",
      "#tgv"
    ],
    "duration": 9500
  },
  {
    "key": "modulator",
    "label": "電光轉換",
    "kind": "光引擎 · TX 剖面",
    "title": "調變器把資料寫到光上",
    "body": "外置雷射經供光纖送入穩定的連續光（CW）。EIC 驅動 PIC 調變器改變光強，把資料寫到光上。",
    "tags": [
      [
        "紫灰線",
        "驅動訊號"
      ],
      [
        "金線",
        "未調變供光"
      ]
    ],
    "detail": "金線是供光路徑。綠線從完成調變的地方開始，沿合波器和資料光纖前進。",
    "refs": [
      3,
      4,
      38,
      39
    ],
    "duration": 9000,
    "link": [
      "看外置雷射如何供光",
      "#external-laser"
    ]
  },
  {
    "key": "fau",
    "label": "合波與 BFC",
    "kind": "光引擎 · 出纖近照",
    "title": "四個波長共用一條發射纖",
    "body": "四路資料光分別以 PAM4 調變，再合到同一條發射單模纖。Bailly 的光引擎透過 BFC 接到機內光纖線組。",
    "tags": [
      [
        "FR4 埠",
        "1 芯 TX ＋ 1 芯 RX"
      ],
      [
        "實機引擎介面",
        "BFC 盲插接頭"
      ]
    ],
    "detail": "BFC 負責接合，FAU 定位光纖。常見的晶片耦合方式有端面（EC）和光柵（GC）。FR4 的四個標稱波長是 1271、1291、1311、1331 nm。",
    "refs": [
      5,
      35,
      36,
      38,
      48,
      61
    ],
    "link": [
      "比較 BFC 與 FAU",
      "#cpoEngineering"
    ],
    "duration": 9000
  },
  {
    "key": "lc",
    "label": "LC 光纖接頭",
    "kind": "機櫃 A · 機箱側剖",
    "title": "資料經雙工 LC 光纖接頭出機箱",
    "body": "Bailly 的前面板雙工 LC 將兩芯並排。TX 纖送出四路合波後的資料光，RX 纖接收對端送回的資料光。",
    "tags": [
      [
        "實機面板",
        "128 個雙工 LC"
      ],
      [
        "每埠光纖",
        "1 芯 TX ＋ 1 芯 RX"
      ]
    ],
    "detail": "配線要讓一端的 TX 對到另一端的 RX。前面板的外置雷射使用獨立的供光路徑。",
    "refs": [
      38,
      39,
      47
    ],
    "duration": 8000,
    "link": [
      "看雙工 LC 怎麼接",
      "#duplex-lc"
    ]
  },
  {
    "key": "rack",
    "label": "跨機櫃",
    "kind": "機櫃 A → 機櫃 B · 配線",
    "title": "單模纖把資料送過機櫃",
    "body": "沿跳線或配線架跨到另一座機櫃。途中如果設置可拆的擴束接點，光束會先準直，再跨過小間隙並重新聚焦。",
    "tags": [
      [
        "示範拓撲",
        "同一機房內的鏈路"
      ],
      [
        "選配接點",
        "配線架 EBO"
      ]
    ],
    "detail": "上方主線保留 Bailly 的 LC 介面；下方虛線是配線場景的接頭放大圖。選用 EBO 時須驗證轉接、極性和鏈路損耗。",
    "refs": [
      1,
      7,
      9,
      38,
      42
    ],
    "link": [
      "看什麼時候需要 EBO",
      "#ebo-why"
    ],
    "duration": 10500
  },
  {
    "key": "rx",
    "label": "接收與解波",
    "kind": "機櫃 B · 400G FR4 接收端",
    "title": "資料光分回四個波長",
    "body": "對端 FR4 接收端先解波。光偵測器將各波長的光功率變化轉成電流，TIA 再把電流轉成電壓。",
    "tags": [
      [
        "光路",
        "解波 → 光偵測"
      ],
      [
        "電路",
        "TIA → ADC／DSP"
      ]
    ],
    "detail": "圖中以採用 DSP 的 FR4 接收端為例。TIA 後由 ADC 取樣，DSP 做等化與 PAM4 判決。數位處理可由模組或主機端分工。FEC 負責後續的錯誤更正。",
    "refs": [
      3,
      13,
      37,
      47
    ],
    "link": ["看接收端 DSP 示意", "#fr4-dsp"],
    "duration": 8500
  },
  {
    "key": "arrival",
    "label": "到達對端",
    "kind": "機櫃 B · 資料交付",
    "title": "另一端 ASIC 收到資料",
    "body": "接收端將資料交給機櫃 B 的交換 ASIC，再按網路規則送到目標。這一跳完成了電 → 光 → 電的傳輸。",
    "tags": [
      [
        "驗收",
        "光功率、誤碼率與 FEC"
      ],
      [
        "網路層級",
        "機房內可屬 Scale-Out"
      ]
    ],
    "detail": "同樣跨機櫃的連接，如果服務於單一緊密耦合的加速器域，也可能屬於 Scale-Up；用途和拓撲決定分類。",
    "refs": [
      3,
      39,
      40,
      41,
      42
    ],
    "link": [
      "比較五個擴展層級",
      "#scale"
    ],
    "duration": 8500
  }
],engineeringViews=[{key:"electrical",label:"\u96FB\u8A0A\u865F",heading:"\u7528\u77ED\u96FB\u8DEF\u63DB\u66F4\u597D\u7684\u8A0A\u865F\u9918\u88D5",facts:[["\u8D70\u54EA\u88E1","ASIC SerDes \u2192 \u5C01\u88DD\u4E92\u9023 \u2192 EIC"],["\u91CF\u4EC0\u9EBC","\u5DEE\u5206\u963B\u6297\u3001\u63D2\u640D\u3001\u4E32\u97F3\u3001\u6296\u52D5"],["\u600E\u9EBC\u505A","\u77ED\u8DEF\u7531\u3001\u5339\u914D\u56DE\u6D41\u3001\u96FB\u8207\u71B1\u5171\u540C\u6392\u5E03"]],refs:[3,10,38]},{key:"optical",label:"\u5149\u8207\u7E96",heading:"\u7B97\u6E05\u695A\u6BCF\u4E00\u500B\u8026\u5408\u9EDE\u7684\u640D\u5931",facts:[["Bailly 光路","PIC 出光 → BFC 接合 → 機內光纖 → 面板雙工 LC"],
  ["BFC","Blind-mate Fiber Connector。Bailly 用來對接光引擎與機內光纖線組的盲插式接頭，重點在裝配時的導引與接合。"],
  ["FAU","Fiber Array Unit（光纖陣列單元）。用 V 溝等結構固定多芯光纖的節距與端面，讓纖芯對準晶片耦合器。"],
  ["位置關係","FAU 可位於 BFC 接合面附近，也可整合在接頭組件內。裝配時，FAU 對準纖芯，BFC 則引導兩端接合。"],["\u91CF\u4EC0\u9EBC","\u6BCF\u82AF IL\u3001RL\u3001\u63A5\u6536\u9748\u654F\u5EA6"],["\u600E\u9EBC\u505A","\u5C0D\u4F4D\u5F8C\u91CD\u6E2C\uFF0C\u7559\u53CD\u5C04\u3001\u8001\u5316\u8207\u61C9\u529B\u9918\u88D5"]],refs:[5,36,38]},{key:"thermal",label:"\u71B1\u8207\u6A5F\u69CB",heading:"\u6676\u7247\u71B1\u5F80\u4E0A\u8D70\uFF0C\u5149\u7E96\u5F9E\u5074\u9762\u51FA",facts:[["\u8D70\u54EA\u88E1","\u88F8\u6676 \u2192 TIM \u2192 \u6563\u71B1\u5668 \u2192 \u6C23\u6D41"],["\u91CF\u4EC0\u9EBC","\u5F15\u64CE\u6EAB\u5EA6\u3001\u71B1\u6F02\u79FB\u3001\u5C01\u88DD\u7FF9\u66F2"],["\u600E\u9EBC\u505A","\u628A\u96F7\u5C04\u79FB\u51FA\u71B1\u5340\uFF0C\u7D66\u7E96\u7DDA\u7559\u5F4E\u66F2\u8207\u62C6\u5378\u7A7A\u9593"]],refs:[3,4,39]},{key:"test",label:"\u6E2C\u8A66\u8207\u826F\u7387",heading:"\u5F9E\u6676\u5713\u5230\u6A5F\u7BB1\uFF0C\u4E09\u6B21\u628A\u4E0D\u826F\u627E\u51FA\u4F86",facts:[["\u6676\u5713\u7D1A","\u5149\u96FB\u63A2\u6E2C\u8207\u5DF2\u77E5\u826F\u54C1\u7BE9\u9078"],["\u5F15\u64CE\u7D1A","\u91CF\u9010\u82AF IL\uFF0FRL\uFF0C\u78BA\u8A8D\u56DE\u710A\u5F8C\u5C0D\u4F4D"],["\u7CFB\u7D71\u7D1A","\u91CF BER \u8207 FEC\uFF0C\u505A\u6EAB\u5FAA\u8207\u63D2\u62D4"]],refs:[5,12,15,39]}],scaleLevels=[
  {
    "key": "in",
    "label": "Scale-In",
    "zh": "封裝內",
    "title": "晶粒與記憶體之間",
    "scope": "單一封裝",
    "media": "短距電性晶粒互連，例如 UCIe；另有光 I/O 晶粒設計",
    "driver": "每毫米可用頻寬、每位元功耗、供電和散熱密度",
    "design": "優先比較中介層、橋接與短電路的密度。光 I/O 方案還要安排雷射供光與光纖出入口。",
    "refs": [
      3,
      10,
      40,
      49
    ],
    "path": "以共封裝加速器為例，運算晶粒可經矽中介層讀寫旁邊的 HBM。若是兩個邏輯晶粒互連，可用 UCIe 等封裝內電性介面。",
    "optical": "封裝內的超短路段以電性為主。若設計採光 I/O 晶粒，電訊號走到光 I/O 後才轉為光，再從封裝邊緣出纖；封裝也須安排耦合、供光及散熱。",
    "validate": "每毫米邊緣頻寬、每位元能耗和封裝熱密度。光 I/O 還要量回焊後的耦合損耗、對位偏差和供光餘裕。"
  },
  {
    "key": "up",
    "label": "Scale-Up",
    "zh": "機櫃內互連",
    "title": "把多個加速器當成同一個緊密運算域",
    "scope": "以機櫃內連接同一批 GPU 為例，同一運算域也可跨櫃",
    "media": "短距 DAC／AEC 或板上銅；更長與更高密度場景可用 NPO／CPO",
    "driver": "低延遲、高雙向頻寬、同步與錯誤容忍",
    "design": "想像同櫃 GPU 正分工跑同一個模型，互傳張量或梯度。這是 Scale-Up 的典型情境。若同一個加速器域延伸到隔壁機櫃，跨櫃那段也仍服務 Scale-Up。",
    "refs": [
      40,
      41
    ],
    "path": "同一個模型運算域裡，GPU A 把局部結果經低延遲互連或 Scale-Up 交換器送到 GPU B，與同域加速器做集合通訊。",
    "optical": "板上走線或短距銅纜可先滿足設備內的連接。跨托盤或機櫃時，若銅的到達距離、出線空間或功耗有壓力，可把光引擎放到交換晶片附近。",
    "validate": "量高負載下的雙向有效頻寬、延遲及尾延遲，再核對重傳與錯誤率。用光時另外看鏈路功率餘裕與換修方式。"
  },
  {
    "key": "out",
    "label": "Scale-Out",
    "zh": "機櫃間互連",
    "title": "用交換網路把多座機櫃連成叢集",
    "scope": "同一機房或資料中心內，跨櫃連接叢集節點",
    "media": "乙太網路或 InfiniBand；單模直檢光模組、CPO 交換器與面板配線",
    "driver": "埠密度、組網與擁塞控制、可維修性",
    "design": "想像 A 櫃伺服器經資料中心交換網路把工作送到 B 櫃伺服器，讓更多運算節點加入叢集。這是 Scale-Out 的典型情境。Bailly 導覽展示其中一個交換節點的光鏈路。",
    "refs": [
      38,
      39,
      40,
      42,
      46
    ],
    "path": "一台伺服器的網路介面經機櫃頂部交換器進入葉脊網路，再到另一座機櫃的伺服器。本站的 Bailly 導覽就是其中一個交換節點的光鏈路。",
    "optical": "機櫃間可用單模直檢光纖。400GBASE-FR4 用四個波長共用一條 TX 纖；交換器端則可依埠密度與維修需求採可插拔光模組或 CPO。",
    "validate": "看埠數、光纖極性、插入損耗、FEC 前後誤碼率和擁塞表現。密集配線也要比較接頭清潔與換線時間。"
  },
  {
    "key": "across",
    "label": "Scale-Across",
    "zh": "跨園區／場站",
    "title": "把不同資料中心接起來",
    "scope": "園區、都會或長途跨站點",
    "media": "DCI、DWDM、相干光模組、光放大與路由",
    "driver": "光功率、OSNR、色散、保護路由與地理延遲",
    "design": "較長鏈路常用相干 DSP 和光線路系統。機房內的 FR4 接法主要用於較短的直檢鏈路。",
    "refs": [
      40,
      42,
      46,
      47
    ],
    "path": "資料中心 A 的邊界路由器連到 DCI 傳輸設備，經跨園區或跨都會光纖到資料中心 B，再回到對端網路。",
    "optical": "較長或高容量鏈路可用相干光與 DWDM，在同一纖芯疊加多波長。距離拉長時還可能經過光放大、分合波或光路切換設備。",
    "validate": "看光訊噪比（OSNR）、色散、出纖功率、路由延遲和備援。實際用直檢或相干，取決於距離、容量與既有線路條件。"
  },
  {
    "key": "above",
    "label": "Scale-Above",
    "zh": "邊緣與非地面",
    "title": "連到地面網路之外的端點",
    "scope": "分散式邊緣、衛星與非地面網路",
    "media": "地面光纖與無線回傳，或自由空間雷射星間鏈路",
    "driver": "可視窗口、指向與追蹤、可用性、地面站部署",
    "design": "這是 Keysight 五層框架中的延伸類別。自由空間光要對準移動端點，地面接頭則服務設備內部或地面光纖。",
    "refs": [
      40
    ],
    "path": "以低軌衛星為例，資料從地面區域邊緣節點經光纖到地面站，再由上行鏈路送進衛星網路。衛星之間可透過光學終端做雷射互連。",
    "optical": "地面設備仍可用光纖。星間雷射則在自由空間傳送，需捕捉並持續追蹤移動端點；地面上行架構也可採射頻。",
    "validate": "看可見窗口、指向誤差、捕捉時間、鏈路可用率及切換。若採地面到衛星的光鏈路，雲霧也會影響可用性。"
  }
],tgvStages=[
  {
    "key": "hole",
    "label": "形成通孔",
    "headline": "用雷射與蝕刻做出孔形",
    "body": "「改質」就是先改變玻璃局部的材料性質。把超短脈衝雷射聚焦在預定孔位，讓掃過的玻璃更容易被蝕刻液溶解。濕蝕刻再優先沿這條路移除玻璃，留下通孔。這就是雷射誘發深蝕刻（LIDE），用雷射畫出蝕刻路徑，讓孔徑和輪廓可控。近直孔可縮小孔距，沙漏孔的寬孔口則有利於兩面金屬沉積。",
    "measure": "入口與出口孔徑、最窄孔徑、孔距、深寬比、側壁粗糙度和微裂紋",
    "refs": [
      43,
      44,
      45
    ]
  },
  {
    "key": "seed",
    "label": "黏著與種子層",
    "headline": "讓玻璃孔壁開始導電",
    "body": "先清潔玻璃，再建立可附著的導電種子層，例如 Ti／Cu。深窄孔若以濺鍍難以覆蓋中段，可視流程搭配化學鍍或其他高覆蓋沉積方式。先確認整段連通，後續電鍍才有連續的起鍍面。",
    "measure": "孔口及孔內膜厚、最窄處覆蓋、導通及附著力",
    "refs": [
      43,
      44
    ]
  },
  {
    "key": "fill",
    "label": "電鍍銅",
    "headline": "沿孔壁增厚，或把通孔填滿",
    "body": "可沿孔壁鍍銅，也可把孔填成實心。選擇要看通孔電阻、承載電流和熱循環可靠度。實心填孔若從孔口提早封住，銅可能無法再填進內部，留下接縫或空洞。",
    "measure": "孔內空洞、接縫、孔壁銅厚、通孔電阻與填孔一致性",
    "refs": [
      43,
      44,
      45
    ]
  },
  {
    "key": "rdl",
    "label": "平坦化與增層",
    "headline": "用增層微孔把 TGV 接到上下 RDL",
    "body": "以採用 ABF 的玻璃核心載板為例。先用化學機械平坦化（CMP）等方式移除多餘面銅，再於玻璃兩面貼合 ABF（Ajinomoto Build-up Film）作為絕緣介電層。雷射在薄膜內開微孔，金屬化後接上 TGV 端點和銅重佈線（RDL）。圖中每面各畫一層，材料和層數依載板設計而定。對 CPO 而言，這些銅線可分配電源、接地與電訊號，資料光則由光纖或波導傳輸。",
    "measure": "平坦度、銅凹陷或凸出、微孔對位與導通、增層附著力",
    "refs": [
      21,
      43,
      44,
      45
    ]
  },
  {
    "key": "verify",
    "label": "可靠度驗證",
    "headline": "熱循環後，電還能不能通？",
    "body": "銅、玻璃與增層材料的熱膨脹不同。熱循環前後可量測串接 RDL、增層微孔與 TGV 的電阻，並以適合的檢測手段抽查銅內空洞、玻璃裂紋及增層界面剝離。若同一模組還有玻璃光波導，也要另測耦合與光損。",
    "measure": "熱循環前後電阻、玻璃裂紋、增層界面剝離與局部空洞",
    "refs": [
      43,
      44,
      45
    ]
  }
],eboCases=[{key:"dust",label:"\u5BC6\u96C6\u914D\u7DDA\u9047\u5230\u7070\u5875",title:"\u540C\u4E00\u7C92\u7070\u5875\uFF0C\u906E\u6389\u7684\u5149\u4E0D\u4E00\u6A23\u591A",body:"\u5169\u908A\u90FD\u653E\u4E00\u7C92\u76F4\u5F91 7 \xB5m \u7684\u7070\u5875\u5728\u5149\u6591\u4E2D\u592E\u3002\u7A84\u5149\u6591\u6709\u8F03\u5927\u6BD4\u4F8B\u88AB\u906E\u4F4F\uFF0C\u64F4\u675F\u5F8C\u6709\u66F4\u591A\u5149\u529F\u7387\u843D\u5728\u7070\u5875\u4EE5\u5916\u3002\u5927\u91CF\u63D2\u63A5\u6642\uFF0C\u53EF\u671B\u6E1B\u5C11\u56E0\u843D\u5875\u800C\u6E05\u6F54\u8207\u91CD\u63D2\u7684\u6B21\u6578\u3002",dust:7,offset:0,tilt:0,refs:[1,50,51]},{key:"move",label:"\u66F4\u63DB\u7DDA\u7D44\u6642\u504F\u5FC3",title:"\u653E\u5BEC\u6A6B\u5411\u5C0D\u4F4D\uFF0C\u4ECD\u8981\u63A7\u5236\u50BE\u89D2",body:"\u628A\u5169\u7A2E\u63A5\u982D\u5404\u6A6B\u5411\u504F\u79FB 6 \xB5m\u3002\u8F03\u5BEC\u7684\u5149\u6591\u5728\u540C\u6A23\u4F4D\u79FB\u4E0B\u91CD\u758A\u66F4\u591A\u3002\u4E0D\u904E\u64F4\u675F\u5F8C\u540C\u4E00\u50BE\u89D2\u4E5F\u53EF\u80FD\u5E36\u4F86\u8F03\u5927\u7684\u8026\u5408\u640D\u5931\uFF0C\u6A5F\u69CB\u5B9A\u4F4D\u8207\u6DF7\u914D\u9A57\u8B49\u4F9D\u7136\u91CD\u8981\u3002",dust:0,offset:6,tilt:0,refs:[6,14]},{key:"clean",label:"\u4E7E\u6DE8\u4E14\u5F88\u5C11\u62C6\u88DD",title:"\u65E2\u6709\u63A5\u89F8\u5F0F\u63A5\u982D\u4E5F\u53EF\u80FD\u662F\u5408\u9069\u9078\u64C7",body:"\u5169\u5074\u90FD\u4E7E\u6DE8\u4E14\u5C0D\u6E96\u6642\uFF0C\u6A21\u578B\u4E2D\u7684\u9644\u52A0\u640D\u5931\u70BA\u96F6\u3002\u82E5\u5DF2\u7528\u6210\u719F\u7684 LC \u6216 MPO\u3001\u6E05\u6F54\u6D41\u7A0B\u5230\u4F4D\u4E14\u5F88\u5C11\u62C6\u88DD\uFF0C\u662F\u5426\u503C\u5F97\u63DB EBO \u8981\u770B\u9810\u7B97\u3001\u4ECB\u9762\u76F8\u5BB9\u548C\u5BE6\u969B\u7DAD\u4FEE\u5DE5\u6642\u3002",dust:0,offset:0,tilt:0,refs:[1,3,7]}],eboCompanies=[["Microsoft Azure","\u65E9\u671F\u4F7F\u7528\uFF0B\u90E8\u7F72\u516C\u544A","Microsoft 在資料中心試用 3M EBO 後，於 2026 年 7 月宣布在 Azure 資料中心部署。",[26,50]],["Amazon Web Services\uFF08AWS\uFF09","\u5DF2\u516C\u5E03\u90E8\u7F72\u8A08\u756B","AWS 在 2026 年 10 月宣布擴大與 3M 的合作，計畫在資料中心部署更多 EBO 接頭。",[25]],["\u4F4F\u53CB\u96FB\u5DE5\uFF0FRosenberger","\u5DF2\u63A8\u51FA\u76F8\u61C9\u7522\u54C1","\u4F4F\u53CB\u96FB\u5DE5\u63D0\u4F9B\u63A1\u7528 3M \u63D2\u82AF\u7684 12\uFF0F16 \u82AF\u7DDA\u7D44\uFF1BRosenberger \u516C\u958B EBO MPE \u63A5\u982D\u7522\u54C1\u3002",[8,9]],["Molex","\u5DF2\u767C\u8868\u64F4\u675F\u63A5\u982D","2025 \u5E74\u516C\u5E03 VersaBeam EBO \u7CFB\u5217\uFF0C\u9762\u5411\u8D85\u5927\u898F\u6A21\u8CC7\u6599\u4E2D\u5FC3\u3001\u96F2\u7AEF\u8207\u908A\u7DE3\u914D\u7DDA\u3002",[52]],["US Conec\uFF0FCorning\uFF0FFujikura","\u5E73\u884C\u64F4\u675F\u7522\u54C1\u8DEF\u7DDA","PRIZM TMT \u642D\u914D MMC\uFF0C\u53E6\u6709\u591A\u4F86\u6E90\u88FD\u9020\u5354\u8B70\u3002\u9078\u578B\u6642\u61C9\u67E5\u5C0D\u61C9\u5916\u6BBC\u3001\u63D2\u82AF\u548C\u6DF7\u914D\u898F\u683C\u3002",[23,24]],["Lightmatter\uFF0FSENKO","\u6676\u7247\u7AEF\u64F4\u675F\u5408\u4F5C","\u516C\u958B\u628A\u5782\u76F4\u64F4\u675F\u5149\u5B78\u548C\u53EF\u62C6\u5F0F PIC \u63A5\u982D\u7D50\u5408\uFF0C\u4E3B\u8981\u89E3\u6C7A\u6676\u7247\u7AEF\u88DD\u7E96\u8207\u7DAD\u4FEE\u3002",[18]]],byId=e=>document.getElementById(e),reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches,canvasMotionStarts=new Map,animateCanvas=e=>canvasMotionStarts.set(e,performance.now()),clamp=(e,t,a)=>Math.min(a,Math.max(t,e)),mix=(e,t,a)=>e+(t-e)*a,setPressed=(e,t,a)=>{e.querySelectorAll("button").forEach(s=>{s.setAttribute("aria-pressed",String(s.dataset[t]===a))})},referenceLinks=e=>e.map(t=>`<a class="ref" href="#ref-${t}" aria-label="\u8CC7\u6599\u4F86\u6E90 ${t}">[${t}]</a>`).join("");function renderNotes(e,t){byId(e).innerHTML=t.map(([a,s,o])=>`<details><summary>${a}</summary><div class="explanation"><p>${s} ${referenceLinks(o)}</p></div></details>`).join("")}renderNotes("engineNotes",engineNotes),renderNotes("eboNotes",eboNotes),renderNotes("industryNotes",industryNotes),sources.push(...[["證券櫃檯買賣中心｜上櫃公司基本資料","可依公司代號核對公司名稱及官方網站。","https://www.tpex.org.tw/openapi/v1/mopsfin_t187ap03_O"],["聯亞光電｜公司與產品","化合物半導體磊晶及光通訊用磊晶產品。","https://www.lmoc.com.tw/"],["光環科技｜公司與產品","光通訊用雷射、光偵測器等主動元件。","https://www.truelight.com.tw/"],["華星光通｜公司與產品","資料通訊光收發次模組與光通訊元件。","https://www.luxnetcorp.com.tw/"],["波若威｜公司與產品","光纖網路用被動光元件與波分多工相關產品。","https://www.browave.com/"],["旺矽科技｜公司與產品","探針台、量測與測試設備。","https://www.mpi.com.tw/"],["前鼎光電｜公司與產品","光纖通訊收發模組。","https://www.apacoe.com.tw/"],
  ["Micromachines｜矽光子光柵耦合器綜述","Cheng 等人（2020）。光柵繞射、工作頻寬、偏振與垂直耦合設計。","https://doi.org/10.3390/mi11070666"],
  ["Applied Sciences｜矽光子端面耦合器綜述","Mu 等人（2020）。反錐形波導、模場匹配與光纖對位公差。","https://doi.org/10.3390/app10041538"],
  ["臺灣證券交易所｜大立光電（3008）","公司基本資料及主要經營業務。可循報表中的法說影音連結查詢公司說明。","https://www.twse.com.tw/pdf/ch/3008_ch.pdf"],
  ["大立光（3008.TT）｜初次報告","2026 年 7 月 14 日，第 6–7 頁。COUPE 的 GC 與 EC、EPIC-BOE 多排光纖配置及康寧 Glass Bridge。"],
  ["Largan Precision (3008.TW)｜法說分析","2026 年 10 月 8 日，第 1、3 頁。單排 FA 搭配 GC 的開發方向與 FAU 組裝規劃。"],
  ["光通產業｜光收發模組升級，OCS、CPO 將接棒","2026 年 8 月 18 日，第 1、7 頁及圖 9。光通訊磊晶、雷射、光偵測器、DSP、封測與模組組裝。"],
  ["光聖（6442）｜光纖配線與光學組件","2026 年 6 月 22 日。高密度光纜、配線卡匣與合聖科技的可拆式二維 FAU 展示。"],
  ["統新（6426）｜光學鍍膜與濾光片","2026 年 12 月 7 日。通訊用薄膜濾光片、波分多工與 FAU 抗反射鍍膜。"],
  ["穎崴（6515）｜半導體測試介面","2026 年 9 月 30 日。測試治具、探針卡與 CPO 光電聯測。"]
]);
byId("sourceList").innerHTML=sources.map(([title,note,url],index)=>{
  const id = "ref-" + (index + 1);
  const number = String(index + 1).padStart(2,"0");
  const label = '<strong>[' + number + ']</strong>' + title;
  if (!url) return '<div class="source-note" id="' + id + '" tabindex="-1">' + label + '<small>研究報告書目 · ' + note + '</small></div>';
  return '<a href="' + url + '" id="' + id + '" target="_blank" rel="noopener">' + label + '<small>' + note + '</small></a>';
}).join("")+'<div class="source-note"><strong>\u9644\u4EF6</strong>\u7389\u6676\u5149\u7814\u7A76\u5831\u544A\u3001LDS CPO \u6280\u8853\u7C21\u5831<small>\u4F5C\u70BA\u4E3B\u984C\u8207\u7522\u696D\u74B0\u7BC0\u7684\u95B1\u8B80\u7DDA\u7D22\u3002\u9801\u9762\u4E0A\u7684\u5408\u4F5C\u6848\u4F8B\u3001\u6A21\u578B\u5047\u8A2D\u8207\u516C\u958B\u8CC7\u6599\u5206\u5225\u65BC\u76F8\u95DC\u6BB5\u843D\u8A3B\u660E\u3002</small></div>',byId("glossary").innerHTML=glossary.map(([e,t])=>`<dl><dt>${e}</dt><dd>${t}</dd></dl>`).join("");function revealReferenceTarget(){const{hash:e}=window.location;if(e!=="#sources"&&!/^#ref-\d+$/.test(e))return;const t=byId(e.slice(1));t&&(byId("sourceDisclosure").open=!0,t.scrollIntoView())}window.addEventListener("hashchange",revealReferenceTarget),document.addEventListener("click",e=>{const t=e.target.closest('a[href="#sources"], a[href^="#ref-"]');t&&t.hash===window.location.hash&&revealReferenceTarget()}),revealReferenceTarget();const archModes=byId("archModes");archModes.innerHTML=Object.entries(architectures).map(([e,t])=>`<button data-architecture="${e}">${t.label}</button>`).join("");
const archSymbols = {
  asic: '<rect x="10" y="5" width="22" height="22" rx="3"/><path d="M15 2v3m6-3v3m6-3v3M15 27v3m6-3v3m6-3v3M7 10h3m-3 6h3m-3 6h3m22-12h3m-3 6h3m-3 6h3"/><rect x="15" y="10" width="12" height="12" rx="1" fill="currentColor" fill-opacity=".13"/>',
  engine: '<rect x="2" y="5" width="38" height="22" rx="4"/><path d="M5 16h5l3-6 4 12 3-6h2"/><path stroke="#0e7559" d="M22 16c3-15 8 15 15 0M22 16c3 15 8-15 15 0"/>',
  fiber: '<path d="M2 11h14v10H2m14-13h11v16H16zM27 13h7v6h-7M34 16h6M7 11v10m5-10v10M21 8V5h8l3 4"/>'
};
function archIcon(name) {
  return '<svg viewBox="0 0 42 32" width="42" height="32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + archSymbols[name] + '</svg>';
}
function showArchitecture(key) {
  const mode = architectures[key];
  setPressed(archModes,"architecture",key);
  const diagram = byId("archDiagram");
  diagram.style.setProperty("--electrical",mode.electrical);
  diagram.style.setProperty("--optical",mode.optical);
  const functionLabel = {pluggable:"可含 DSP",npo:"電光轉換",cpo:"FAU 定位"};
  diagram.innerHTML = `
    <div class="arch-chip arch-asic">${archIcon("asic")}ASIC<small>交換晶片</small><small class="arch-function">SerDes</small></div>
    <div class="arch-wire electric-key"><span>電訊號</span></div>
    <div class="arch-chip arch-engine">${archIcon("engine")}${mode.chip}<small>${mode.place}</small><small class="arch-function">${functionLabel[key]}</small></div>
    <div class="arch-wire light-key"><span>資料光</span></div>
    <div class="arch-chip arch-fiber">${archIcon("fiber")}光纖<small>連到對端</small></div>`;
  byId("archDetail").innerHTML = mode.items.map(([title,copy]) =>
    `<div><h3>${title}</h3><p>${copy}</p></div>`
  ).join("");
}
archModes.addEventListener("click",e=>{const t=e.target.closest("button");t&&showArchitecture(t.dataset.architecture)}),showArchitecture("cpo");
const chainTabs = byId("chainTabs");
chainTabs.innerHTML = chain.map((station,index) =>
  `<button type="button" data-chain="${index}" id="stage-${station.id}" aria-controls="chainDetail supplierHeading playerRows gseoCase">${station.label}</button>`
).join("");

function showChain(index) {
  const station = chain[index];
  setPressed(chainTabs,"chain",String(index));
  byId("chainDetail").innerHTML = `
    <h3>${station.title}</h3>
    <div class="chain-grid">${station.items.map(([title,body]) =>
      `<div><h4>${title}</h4><p>${body}</p></div>`
    ).join("")}</div>
    <p class="evidence">技術來源 ${referenceLinks(station.refs)}</p>`;
  byId("supplierHeading").innerHTML = `${station.label}供應商 <span>${station.suppliers.length} 家</span>`;
  const [label,url] = station.link;
  byId("stageLink").textContent = label;
  byId("stageLink").href = url;
  byId("playerRows").innerHTML = station.suppliers.map(([name,alias,product,application,refs]) => `
    <tr role="row">
      <th scope="row" role="rowheader">${name}${alias ? `<small>${alias}</small>` : ""}</th>
      <td class="player-role" role="cell">${product}</td>
      <td class="player-evidence" role="cell">${application} ${referenceLinks(refs)}</td>
    </tr>`).join("");
  byId("gseoCase").hidden = station.id !== "connector";
}

function stationFromHash() {
  return chain.findIndex(station => location.hash === "#stage-"+station.id);
}
chainTabs.addEventListener("click", event => {
  const button = event.target.closest("button[data-chain]");
  if (!button) return;
  showChain(Number(button.dataset.chain));
  history.replaceState(history.state,"","#"+button.id);
});
window.addEventListener("hashchange", () => {
  const index = stationFromHash();
  if (index >= 0) showChain(index);
});
showChain(Math.max(0,stationFromHash()));
const model=byId("packageModel"),scene=model.getContext("2d"),tags=byId("modelTags"),modelState={yaw:-.57,pitch:.65,explosion:0,expanded:!1,mode:"tx",selected:"asic"},activeTags=["asic","eic","pic","fau","ferrule","fiber","laser","feed","cooling","substrate"],stepList=byId("signalSteps"),modeGroup=byId("pathModes"),signalColors={electric:"#cbc3f1",optical:"#83e5c2",laser:"#ffc47b"};function showPart(e){modelState.selected=e,animateCanvas(model);const t=components[e];byId("componentDetail").innerHTML=`<div><p class="eyebrow">${t.role}</p><h3>${t.label}</h3></div><p>${t.copy}</p><p class="detail-key"><strong>\u5DE5\u7A0B\u91CD\u9EDE</strong><br>${t.key} ${referenceLinks(t.refs)}</p>`,[...stepList.children].forEach(a=>{const s=a.dataset.part===e;a.setAttribute("aria-pressed",String(s)),a.querySelector("i").textContent=s?"\u203A":""}),[...tags.children].forEach(a=>a.classList.toggle("current",a.dataset.part===e))}
const traceLabels = {
  tx: {asic:"交換晶片", eic:"驅動電路", pic:"光調變器"},
  rx: {pic:"光偵測器", eic:"跨阻放大器", asic:"交換晶片"},
  laser: {laser:"外置雷射", feed:"供光纖", pic:"調變器入光端"}
};
const traceGuide = {
  tx:"PIC 的調變器把電訊號寫入連續光，產生資料光。",
  rx:"PIC 的光偵測器把資料光轉成電流，再送到 EIC 放大。",
  laser:"雷射先送出連續光，到 PIC 調變前還沒載入資料。"
};
function setMode(mode) {
  modelState.mode = mode;
  setPressed(modeGroup,"mode",mode);
  byId("traceGuide").textContent = traceGuide[mode];
  stepList.innerHTML = signalPaths[mode].map((part,index) => {
    const component = components[part];
    const label = part === "ferrule" ? "可拆光纖介面" : traceLabels[mode][part] || component.label;
    const kind = mode === "laser" ? "laser" : ["asic","eic"].includes(part) ? "electric" : "light";
    return `<button type="button" data-part="${part}" class="${kind}-key">
      <span class="step-index">${index+1}</span>
      <span>${label} <small>${component.short}</small></span>
      <i aria-hidden="true"></i>
    </button>`;
  }).join("");
  showPart(signalPaths[mode][0]);
}
function selectPart(e){!signalPaths[modelState.mode].includes(e)&&!["cooling","substrate"].includes(e)&&setMode(["feed","laser"].includes(e)?"laser":"tx"),showPart(e)}modeGroup.addEventListener("click",e=>{const t=e.target.closest("button");t&&setMode(t.dataset.mode)}),stepList.addEventListener("click",e=>{const t=e.target.closest("button");t&&selectPart(t.dataset.part)}),tags.innerHTML=activeTags.map(e=>`<button data-part="${e}" aria-label="\u67E5\u770B${components[e].label}">${e==="feed" ? "供光纖" : e==="fiber" ? "光纖" : components[e].short}</button>`).join(""),tags.addEventListener("click",e=>{const t=e.target.closest("button");t&&selectPart(t.dataset.part)}),byId("explode").addEventListener("click",e=>{modelState.expanded=!modelState.expanded,animateCanvas(model),e.target.setAttribute("aria-pressed",String(modelState.expanded)),e.target.textContent=modelState.expanded?"\u5408\u4E0A\u5C01\u88DD":"\u62C6\u89E3\u5C01\u88DD"}),byId("resetView").addEventListener("click",()=>{Object.assign(modelState,{yaw:-.57,pitch:.65})}),setMode("tx");let pointer,modelTargets={};model.addEventListener("pointerdown",e=>{pointer={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:modelState.yaw,pitch:modelState.pitch,moved:!1},model.setPointerCapture(e.pointerId)}),model.addEventListener("pointermove",e=>{if(!pointer||pointer.id!==e.pointerId)return;const t=e.clientX-pointer.x,a=e.clientY-pointer.y;Math.hypot(t,a)<4&&!pointer.moved||(pointer.moved=!0,modelState.yaw=pointer.yaw+t*.009,modelState.pitch=clamp(pointer.pitch+a*.006,.28,1.27))}),model.addEventListener("pointerup",e=>{if(pointer&&!pointer.moved){const t=model.getBoundingClientRect(),a=Object.entries(modelTargets).map(([s,o])=>[s,Math.hypot(o[0]-e.clientX+t.left,o[1]-e.clientY+t.top)]).sort((s,o)=>s[1]-o[1])[0];a?.[1]<35&&selectPart(a[0])}pointer=null}),model.addEventListener("pointercancel",()=>{pointer=null}),model.addEventListener("keydown",e=>{const t={ArrowLeft:[-.14,0],ArrowRight:[.14,0],ArrowUp:[0,.1],ArrowDown:[0,-.1]};t[e.key]&&(e.preventDefault(),modelState.yaw+=t[e.key][0],modelState.pitch=clamp(modelState.pitch+t[e.key][1],.28,1.27))});function fitCanvas(e,t){const a=e.clientWidth,s=e.clientHeight,o=Math.min(2,window.devicePixelRatio||1);return(e.width!==Math.round(a*o)||e.height!==Math.round(s*o))&&(e.width=Math.round(a*o),e.height=Math.round(s*o)),t.setTransform(o,0,0,o,0,0),t.clearRect(0,0,a,s),[a,s]}function smoothPath(e,t){t.beginPath(),t.moveTo(...e[0].slice(0,2));for(const a of e.slice(1))t.lineTo(...a.slice(0,2))}function strokePath(e,t,a,s){smoothPath(e,t),t.strokeStyle=a,t.lineWidth=s,t.stroke()}function pointOnLines(e,t){const a=e.slice(1).map((o,n)=>Math.hypot(o[0]-e[n][0],o[1]-e[n][1]));let s=a.reduce((o,n)=>o+n,0)*t;for(let o=0;o<a.length;o++){if(a[o]&&s<=a[o])return e[o].slice(0,2).map((n,l)=>mix(n,e[o+1][l],s/a[o]));s-=a[o]}return e.at(-1).slice(0,2)}
// Fit the board, optical I/O and lifted heat spreader between controls and legend.
function packageFrame(width,height,yaw,pitch,lift) {
  const dx = Math.sin(yaw)*Math.sin(pitch);
  const dz = Math.cos(yaw)*Math.sin(pitch);
  const dy = -Math.cos(pitch);
  const edge = Math.abs(dx)*5.5 + Math.abs(dz)*3.05;
  const base = -.53*dy;
  const spreader = -1.92*dx + (-.04-1.7*lift)*dz + (1.05+2.55*lift)*dy;
  const lidEdge = 1.71*Math.abs(dx)+1.92*Math.abs(dz);
  const fiber = 7*dx-.12*dz+.17*dy;
  const top = Math.min(-edge,spreader-lidEdge,fiber-.4);
  const bottom = Math.max(base+edge,spreader+lidEdge,fiber+.4);
  const upperLimit = 59;
  const lowerLimit = height - 56;
  const scale = Math.min(width/15.7*(1-.12*lift), height/9.1, (lowerLimit-upperLimit)/(bottom-top));
  const center = clamp(height*(.56+.08*lift),upperLimit-top*scale,lowerLimit-bottom*scale);
  return [center,scale];
}
function renderModel(e){const[t,a]=fitCanvas(model,scene);if(!t||!a)return;const{yaw:s,pitch:o,selected:n,mode:l}=modelState,p=reduced?1:.105;modelState.explosion=mix(modelState.explosion,Number(modelState.expanded),p);const u=modelState.explosion,M=t*.47,[E,f]=packageFrame(t,a,s,o,u),C=Math.cos(s),B=Math.sin(s),L=Math.cos(o),D=Math.sin(o),S=([i,r,d])=>{const h=i*C-d*B,g=i*B+d*C;return[M+f*h,E+f*(g*D-r*L),g*L+r*D]},x=(i,r,d)=>{smoothPath(i,scene),scene.closePath(),scene.fillStyle=r,scene.fill(),d&&(scene.strokeStyle=d,scene.lineWidth=1,scene.stroke())},b=(i,r,d)=>strokePath(i.map(S),scene,r,d),O=[],_={board:["#3e3831","#2d2822","#322e27"],substrate:["#7c705b","#433e38","#504940"],plate:["#a39987","#554f46","#6b6252"],asic:["#c9b587","#675942","#89795c"],eic:["#8fa3cb","#43587d","#5b72a0"],pic:["#c4e184","#50643a","#71874c"],fau:["#6ce1df","#255f70","#3a8490"],ferrule:["#ecd7aa","#5b5042","#97825c"],laser:["#f6bf7a","#6a4434","#a46947"],metal:["#9e829f","#48433c","#6f6657"]},j={board:0,substrate:.17*u,plate:.44*u,asic:1.2*u,eic:.86*u,pic:.72*u,fau:.58*u,ferrule:.22*u,laser:0,cooling:2.55*u},w=(i,r)=>r+(j[i]||0);function v(i,r,d,h,g,m,$,I,q){const P=d+m,V=i+h,R=r+g,[z,ae,ee]=_[$],se=[[[i,P,r],[V,P,r],[V,P,R],[i,P,R]],[[i,d,r],[V,d,r],[V,P,r],[i,P,r]],[[V,d,r],[V,d,R],[V,P,R],[V,P,r]],[[V,d,R],[i,d,R],[i,P,R],[V,P,R]],[[i,d,R],[i,d,r],[i,P,r],[i,P,R]]],oe=[!0,C<0,B>0,C>0,B<0];se.forEach((ie,Z)=>{if(!oe[Z])return;const W=ie.map(S),ne=W.reduce((Q,K)=>Q+K[2],0)/4,re=n===I;O.push({depth:ne,draw(){const[Q]=W;let K=Z===0?z:Z%2?ae:ee;if(Z===0&&Math.abs(Q[0]-W[2][0])+Math.abs(Q[1]-W[2][1])>1){const Y=scene.createLinearGradient(Q[0],Q[1],W[2][0],W[2][1]);Y.addColorStop(0,z),Y.addColorStop(1,ee),K=Y}x(W,K,re?"#fff2c9":"#f2e4c456"),Z===0&&q&&q(i,r,P+.004,h,g)}})})}function T(i,r,d,h,g){for(let m=1;m<9;m++)b([[i+h*m/9,d,r+.13],[i+h*m/9,d,r+g-.13]],"#fbf6ec7b",1)}function X(i,r,d,h,g){for(let m=1;m<11;m++){const $=i+h*m/11;b([[$,d,r+.14],[$,d,r+g-.14]],"#f9f2e22e",.8);const I=r+g*m/11;b([[i+.13,d,I],[i+h-.13,d,I]],"#f9f2e22e",.8)}x([[i+h*.23,d,r+g*.27],[i+h*.77,d,r+g*.27],[i+h*.77,d,r+g*.73],[i+h*.23,d,r+g*.73]].map(S),"#b19b75","#f4e8ce");for(let m=1;m<6;m++)b([[i+h*.28,d+.01,r+g*(.3+m*.057)],[i+h*.73,d+.01,r+g*(.3+m*.057)]],"#f3e6ca99",.9)}function G(i,r,d,h,g){for(let m=1;m<5;m++){const $=r+g*m/5;b([[i+.06,d,$],[i+h*.29,d,$],[i+h*.46,d,$+.07],[i+h*.67,d,$+.07],[i+h*.95,d,$]],"#edffc2cb",1.4)}}function y(i,r,d,h,g){for(let m=1;m<14;m++){const $=i+h*m/14;b([[$,d,r+.21],[$,d,r+.5],[$+Math.sin(m)*.21,d,r+.85],[$+Math.sin(m)*.21,d,r+g*.25]],"#c3b49266",.72),b([[$,d,r+g-.2],[$,d,r+g-.55],[$-.1,d,r+g*.8],[$-.1,d,r+g*.66]],"#d6c6a165",.72)}for(const[m,$]of[[i+.21,r+.19],[i+h-.21,r+.19],[i+.21,r+g-.23],[i+h-.21,r+g-.23]]){const I=S([m,d,$]);scene.beginPath(),scene.ellipse(I[0],I[1],3.4,2.1,0,0,Math.PI*2),scene.fillStyle="#1c1a15",scene.fill(),scene.strokeStyle="#b5a891",scene.stroke()}}for(let i=-8;i<=8;i++)b([[i,-.76,-5.5],[i,-.76,5.5]],"#b0a59225",.85),Math.abs(i)<=5&&b([[-8,-.76,i],[8,-.76,i]],"#b0a59225",.85);const k=()=>{O.sort((i,r)=>i.depth-r.depth).forEach(i=>i.draw()),O.length=0};v(-5.5,-3.05,-.53,10.9,5.9,.25,"board",null,y),k(),v(-3.85,-2.37,w("substrate",-.28),6.81,4.52,.23,"substrate","substrate",y),k(),v(-3.58,-2.04,w("plate",-.05),6.21,3.9,.16,"plate",null,y),k(),v(-3.18,-1.69,w("asic",.11),2.84,3.15,.52,"asic","asic",X),v(-2.83,-1.4,w("asic",.63),2.1,2.54,.11,"asic","asic",X),v(-.08,-1.48,w("eic",.12),.99,1.7,.36,"eic","eic",T),v(.98,-1.48,w("pic",.12),1.14,1.7,.39,"pic","pic",G),v(.98,.62,w("pic",.11),1.13,.8,.24,"pic",null,G),v(-.12,.64,w("eic",.11),1.02,.76,.21,"eic",null,T),v(2.13,-1.43,w("fau",.12),.73,1.6,.52,"fau","fau",T),v(3.57,-1.31,w("ferrule",-.19),.47,1.44,.66,"ferrule","ferrule",T),v(4.18,-1.31,w("ferrule",-.19),.47,1.44,.66,"ferrule","ferrule",T),v(-5.03,1.42,-.25,2.06,.86,.45,"laser","laser",T),v(-4.91,1.55,.2,1.78,.6,.08,"laser","laser",G);const H=-1.7*u;if(u>.025){v(-3.63,-1.96+H,w("cooling",.63),3.42,3.84,.17,"metal","cooling");for(let i=0;i<9;i++)v(-3.49+i*.36,-1.76+H,w("cooling",.8),.12,3.42,.24,"metal","cooling")}else v(-4.95,-2.41,-.24,1.13,1.32,.18,"metal","cooling",T);k();const A={substrate:[-.74,w("substrate",-.05),2],asic:[-1.82,w("asic",.79),-.17],eic:[.45,w("eic",.54),-.73],pic:[1.57,w("pic",.56),-.73],fau:[2.45,w("fau",.69),-.56],ferrule:[4.09,w("ferrule",.51),-.58],fiber:[6.15,.42,-.35],laser:[-4.02,.34,1.85],feed:[.14,.28,1.77],cooling:u>.025?[-2.02,w("cooling",1.05),-.42+H]:[-4.45,0,-1.8]},F=[[A.asic,A.eic,A.pic],[A.pic,A.fau,A.ferrule,[4.7,.57,-.56],[5.49,.4,-.68],A.fiber],[A.laser,[-2.68,.27,1.85],A.feed,[1.56,.34,1.77],A.pic]];for(let i=0;i<7;i++){const r=i*.105-.31,d=[[2.7,w("fau",.47),-.63+r],[3.38,.22,-.63+r],[4.7,.14,-.63+r],[5.31,.15,-.6+r],[6.22,.16,-.34+r],[7,.17,-.12+r]];b(d,"#1c1a15",3.3),b(d,i%2?"#7dc2a89f":"#97ddb6b9",1.65)}for(let i=0;i<4;i++){const r=i%2?"#ffc47b9d":"#ffe1a399";b([[A.laser[0]+.7,.27,1.62+i*.105],[-2.61,.24,1.62+i*.105],[-.75,.23,1.59+i*.105],[1.8,.22,1.58+i*.105]],r,1.3)}const N=["electric","optical","laser"];for(let i=0;i<F.length;i++){const r=l==="laser"==(i===2);if(b(F[i],signalColors[N[i]]+(r?"30":"0b"),7),b(F[i],signalColors[N[i]]+(r?"ac":"41"),r?1.75:1),e!==null&&r){const d=F[i].map(S);for(let h=0;h<3;h++){const g=(e+i*.18+h/3)%1,[m,$]=pointOnLines(d,l==="rx"?1-g:g);scene.beginPath(),scene.arc(m,$,h===0?3.2:2,0,Math.PI*2),scene.shadowColor=signalColors[N[i]],scene.shadowBlur=10,scene.fillStyle=h===0?"#fff9e7":signalColors[N[i]],scene.fill(),scene.shadowBlur=0}}}modelTargets=Object.fromEntries(Object.entries(A).map(([i,r])=>[i,S(r)]));const U=modelTargets[n];scene.beginPath(),scene.ellipse(U[0],U[1],7,4.5,0,0,Math.PI*2),scene.strokeStyle="#fff2c9",scene.lineWidth=1.35,scene.stroke();placeModelTags(t,a,n,u);
}

// Keep callouts away from the projected parts, toolbar and bottom legend.
function placeModelTags(width,height,selected,explosion) {
  const compact = width < 555;
  const offsets = {
    asic:[-68-30*explosion,-60], eic:[-32,-85], pic:[10,-78], fau:[32,74],
    ferrule:[24,-66], fiber:[28,51], laser:[-46,49], substrate:[-40,66],
    cooling:[-54,-66], feed:[38,72]
  };
  const positions = [];
  const controls = Array.from(tags.children);
  const targets = Object.values(modelTargets);
  const k = clamp(width/590,.7,1.25);
  const bottom = height - 66;
  const displacements = [[0,0],[0,-34],[0,34],[-60,0],[60,0],[-60,-34],[60,-34],[-60,34],[60,34],[0,-68],[0,68]];
  // Reserve space for the user's selected part first.
  const focused = controls.findIndex(tag=>tag.dataset.part===selected);
  if (focused > 0) controls.unshift(...controls.splice(focused,1));
  for (const tag of controls) {
    const part = tag.dataset.part;
    const current = part === selected;
    const show = current || (part === "cooling" ? explosion >= .12 :
      part === "feed" ? modelState.mode === "laser" :
      !compact || ["asic","pic","ferrule","laser","substrate"].includes(part));
    if (!show) { tag.hidden = true; continue; }
    const target = modelTargets[part];
    const [dx,dy] = offsets[part];
    let placed = false;
    for (const [shiftX,shiftY] of displacements) {
      const x = clamp(target[0]+dx*k+shiftX,34,width-34);
      const y = clamp(target[1]+dy*k+shiftY,76,bottom);
      if (positions.some(([px,py])=>Math.abs(px-x)<60 && Math.abs(py-y)<33)) continue;
      if (targets.some(([px,py])=>Math.abs(px-x)<34 && Math.abs(py-y)<21)) continue;
      positions.push([x,y]);
      strokePath([target,[x,y]],scene,"#271f19a6",2.6);
      strokePath([target,[x,y]],scene,current ? "#ffe6a7" : "#ede0cbd9",1.2);
      scene.beginPath();
      scene.arc(target[0],target[1],current ? 3.2 : 2.3,0,Math.PI*2);
      scene.fillStyle = current ? "#ffdb7a" : "#fff3dc";
      scene.fill();
      scene.strokeStyle = "#443d32";
      scene.lineWidth = 1;
      scene.stroke();
      tag.style.left = x+"px";
      tag.style.top = y+"px";
      placed = true;
      break;
    }
    // A crowded angle may hide secondary tags. The parts list remains available.
    tag.hidden = !placed;
  }
}
const bench=byId("beamCanvas"),optics=bench.getContext("2d"),benchState={mode:"ebo"},beamModes=byId("beamModes"),sliderIds=["dust","offset","tilt","mfd"],sliders=Object.fromEntries(sliderIds.map(e=>[e,byId(e)])),presets={clean:[0,0,0],dust:[7,0,0],shift:[0,8,0],tilt:[0,0,.6]};function beamInputs(){return Object.fromEntries(sliderIds.map(e=>[e,Number(sliders[e].value)]))}function computeBeam(e,t){const a=e/2,s=t.tilt*Math.PI/180,o={dust:2*(t.dust/2/a)**2,offset:(t.offset/a)**2,tilt:(Math.PI*a*s/1.31)**2},n=o.dust+o.offset+o.tilt;return{power:100*Math.exp(-n),loss:10*n/Math.LN10}}function updateBench(){animateCanvas(bench);const e=beamInputs(),t=benchState.mode==="ebo",a=[["EBO \u64F4\u675F",computeBeam(e.mfd,e)],["\u7269\u7406\u63A5\u89F8",computeBeam(9,e)]],s=a[t?0:1][1];byId("lossValue").innerHTML=`${s.loss.toFixed(2)} <small>dB</small>`,byId("powerValue").innerHTML=`${s.power.toFixed(1)}<small>%</small>`,byId("dustOut").textContent=`${e.dust} \xB5m`,byId("offsetOut").textContent=`${e.offset} \xB5m`,byId("tiltOut").textContent=`${e.tilt.toFixed(2)}\xB0`,byId("mfdOut").textContent=`${e.mfd} \xB5m`,sliders.mfd.disabled=!t,byId("beamCaption").textContent=t?"\u6E96\u76F4 \u2192 \u8DE8\u904E\u9593\u9699 \u2192 \u518D\u805A\u7126\u3002\u5149\u6591\u548C\u8AA4\u5DEE\u4EE5\u8A87\u5F35\u6BD4\u4F8B\u5448\u73FE\u3002":"\u5169\u5074\u5149\u7E96\u7AEF\u9762\u76F4\u63A5\u63A5\u89F8\u3002\u8AA4\u5DEE\u8207\u7070\u5875\u4EE5\u8A87\u5F35\u6BD4\u4F8B\u5448\u73FE\u3002",byId("beamCompare").innerHTML=a.map(([o,n])=>`<div class="compare-card">${o}<strong>${n.loss.toFixed(2)} dB</strong><div class="compare-track" role="meter" aria-label="${o} \u6A21\u578B\u900F\u904E\u529F\u7387" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${n.power.toFixed(1)}"><span style="width:${n.power}%"></span></div></div>`).join("")}beamModes.addEventListener("click",e=>{const t=e.target.closest("button");t&&(benchState.mode=t.dataset.beam,setPressed(beamModes,"beam",benchState.mode),updateBench())});const presetGroup=document.querySelector(".preset");presetGroup.addEventListener("click",e=>{const t=e.target.closest("button");if(!t)return;const a=t.dataset.preset;presets[a].forEach((s,o)=>{sliders[sliderIds[o]].value=s}),setPressed(presetGroup,"preset",a),updateBench()}),Object.values(sliders).forEach(e=>e.addEventListener("input",()=>{setPressed(presetGroup,"preset",""),updateBench()})),updateBench();function rounded(e,t,a,s,o,n,l,p){e.beginPath(),e.roundRect(t,a,s,o,n),e.fillStyle=l,e.fill(),p&&(e.strokeStyle=p,e.lineWidth=1,e.stroke())}function renderBench(e){const[t,a]=fitCanvas(bench,optics);if(!t||!a)return;const s=beamInputs(),o=benchState.mode==="ebo",n=t*.065,l=t*.19,p=t*.37,u=t*.63,M=t*.81,E=t*.935,f=a*.51,C=f+s.offset*.92,B=Math.tan(s.tilt*Math.PI/180)*t*.15*3,L=o?clamp(s.mfd*.51,14,a*.27):3.2,D=o?p:t/2-1.3,S=o?u:t/2+1.3,x=Math.min(13,Math.max(10,t/47)),b=(y,k,H,A="#e1d9c8")=>{optics.textAlign="center",optics.font=`500 ${x}px "Noto Sans TC", sans-serif`,optics.fillStyle=A,optics.fillText(y,k,H)};for(let y=18;y<a;y+=17)strokePath([[n,y],[E,y]],optics,"#c6ba9f16",.7);for(let y=n;y<E;y+=18)strokePath([[y,18],[y,a-19]],optics,"#c6ba9f16",.7);strokePath([[n,f],[E,f]],optics,"#c5bba44e",.8);const O=o?l:l*.75,_=o?M:M*1.01,j=Math.max(43,L*2+28);rounded(optics,O,f-j/2,D-O,j,5,"#423c34","#90826a"),rounded(optics,S,C-j/2,_-S,j,5,"#423c34","#90826a");const w=o?p-t*.062:D,v=o?u+t*.062:S;if(rounded(optics,n,f-9,w-n,18,5,"#6b5f4b","#cbbd9e"),rounded(optics,v,C-9,E-v,18,5,"#6b5f4b","#cbbd9e"),strokePath([[n,f],[w,f]],optics,"#f3e6c880",2),strokePath([[v,C],[E,C]],optics,"#f3e6c880",2),o){const y=(H,A,F)=>{optics.save(),optics.translate(H,A),optics.rotate(F);const N=L+8;optics.beginPath(),optics.ellipse(0,0,Math.max(6,t*.013),N,0,0,Math.PI*2);const U=optics.createLinearGradient(-7,0,7,0);U.addColorStop(0,"#648ec2"),U.addColorStop(.46,"#b7f9ec"),U.addColorStop(1,"#4d6c9c"),optics.fillStyle=U,optics.globalAlpha=.72,optics.fill(),optics.globalAlpha=1,optics.strokeStyle="#c2fff4",optics.stroke(),optics.restore()};y(p,f,0),y(u,C,s.tilt*.13);const k=optics.createLinearGradient(0,f-L,0,f+L);k.addColorStop(0,"#8ce4be04"),k.addColorStop(.5,"#8ce4be72"),k.addColorStop(1,"#8ce4be04"),smoothPath([[w,f],[p,f-L],[u,f+B-L],[v,C],[u,f+B+L],[p,f+L],[w,f]],optics),optics.fillStyle=k,optics.fill()}const T=o?11:5,X=computeBeam(o?s.mfd:9,s).power/100;for(let y=0;y<T;y++){const k=2*y/(T-1)-1,H=Math.round((.25+.54*(1-Math.abs(k)))*255).toString(16).padStart(2,"0"),A=f+k*L,F=o?[[n,f+k],[w,f+k],[p,A],[u,A+B],[v,C+k],[E,C+k]]:[[n,f+k],[D,f+k*2],[S,C+k*2],[E,C+k]];if(strokePath(F.slice(0,o?4:2),optics,"#83e5c2"+H,1),optics.globalAlpha=clamp(X,.075,1),strokePath(F.slice(o?3:1),optics,"#94e6c9"+H,1),optics.globalAlpha=1,e!==null){const[N,U]=pointOnLines(F,(e+y*.103)%1);optics.beginPath(),optics.arc(N,U,1.8,0,Math.PI*2),optics.fillStyle="#dff9ed",optics.globalAlpha=N<(p+u)/2?.87:X,optics.fill(),optics.globalAlpha=1}}const G=(p+u)/2;s.dust&&(optics.beginPath(),optics.arc(G,f,clamp(s.dust*.65,2.8,20),0,Math.PI*2),optics.fillStyle="#1f1c18",optics.fill(),optics.strokeStyle="#ffc47b",optics.lineWidth=1.3,optics.stroke(),b("\u7070\u5875",G,f+Math.max(32,L+20),"#ffc47b")),b("\u8F38\u5165\u5149\u7E96",l,a-21),b(o?"\u7A7A\u6C23\u9593\u9699":"\u63A5\u89F8\u7AEF\u9762",G,29,"#efdeb9"),b("\u63A5\u6536\u5149\u7E96",M,a-21),o&&(b("\u6E96\u76F4\u5149\u5B78",p,a-21,"#acede6"),b("\u805A\u7126\u5149\u5B78",u,a-21,"#acede6"))}const visibleCanvases=new Set([model,bench]),visibility=new IntersectionObserver(e=>{for(const t of e)t.isIntersecting?(visibleCanvases.add(t.target),animateCanvas(t.target)):visibleCanvases.delete(t.target)},{threshold:.12});visibility.observe(model),visibility.observe(bench);let modelSignature="",benchSignature="",lastCanvasFrame=-1/0;const canvasReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
canvasReducedMotion.addEventListener("change", () => {
  modelSignature = "";
  benchSignature = "";
});
function canvasPhase(canvas, now) {
  const elapsed = now - (canvasMotionStarts.get(canvas) ?? now + 1);
  return canvasReducedMotion.matches || document.hidden || elapsed < 0 ? null : (elapsed % 1550) / 1550;
}
function animate(e){if(requestAnimationFrame(animate),e-lastCanvasFrame<30)return;lastCanvasFrame=e;const t=canvasPhase(model,e),a=canvasPhase(bench,e),s=[model.clientWidth,model.clientHeight,modelState.yaw,modelState.pitch,modelState.expanded,modelState.mode,modelState.selected].join("|");visibleCanvases.has(model)&&(s!==modelSignature||t!==null||Math.abs(modelState.explosion-Number(modelState.expanded))>.001)&&(renderModel(t),modelSignature=s);const o=[bench.clientWidth,bench.clientHeight,benchState.mode,...Object.values(beamInputs())].join("|");visibleCanvases.has(bench)&&(o!==benchSignature||a!==null)&&(renderBench(a),benchSignature=o)}requestAnimationFrame(animate);const colors={shell:"#eddfc6",shellEdge:"#b89d70",ink:"#292725",line:"#7a6c5b",board:"#d8c9af",copper:"#9c522c",sky:"#e8dfce",skyEdge:"#9d8a6b",glass:"#deeee5",glassEdge:"#488072",pic:"#b7d9cc",eic:"#ead6b0",electric:"#575268",data:"#16795e",cw:"#b17a20",heat:"#b44942"},c=colors;function label(e,t,a,{minor:s=!1,anchor:o="start",dark:n=!1}={}){return`<text x="${e}" y="${t}" text-anchor="${o}" class="${s?"diagram-minor":"diagram-label"}${n?" on-dark":""}">${a}</text>`}function box(e,t,a,s,{fill:o=c.shell,edge:n=c.shellEdge,r:l=6,part:p=""}={}){return`<rect x="${e}" y="${t}" width="${a}" height="${s}" rx="${l}" fill="${o}" stroke="${n}" stroke-width="1.4"${p?` data-diagram-part="${p}"`:""}/>`}function line(e,t=c.line,a=1.4,s=""){return`<path d="${e}" fill="none" stroke="${t}" stroke-width="${a}" ${s?`stroke-dasharray="${s}"`:""} stroke-linecap="round" stroke-linejoin="round"/>`}function wire(e,t,a=!0){const s=t==="electrical"?c.electric:t==="data"?c.data:c.cw;return`<path class="wire" d="${e}" stroke="${s}"/>${a?`<path class="wire flow ${t}" d="${e}"/>`:""}`}function dot(e,t,a=c.copper,s=4){return`<circle cx="${e}" cy="${t}" r="${s}" fill="${a}"/>`}function repeated(e,t){return Array.from({length:e},(a,s)=>t(s)).join("")}function svg(id, title, artwork, [x, y, width, height]) {
  return `<svg viewBox="${x} ${y} ${width} ${height}" role="img" aria-labelledby="${id}-title"><title id="${id}-title">${title}</title>
    ${artwork}</svg>`;
}
// The assembly and its polished end show the same four fibers.
function glassFauDrawing() {
  const channels = [68, 138, 208, 278];
  const ends = [523, 603, 683, 763];
  const grooves = (xs, y, half, depth) =>
    xs.map(x => `H${x-half}L${x} ${y+depth}L${x+half} ${y}`).join("");
  return svg("glass-fau", "四芯 FAU 的組裝與研磨端面。玻璃上蓋和 V 溝基座定位四根光纖，以膠材固定。節距量相鄰纖芯的中心距離。", `
    <defs>
      <linearGradient id="fau-fiber" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#95bcaf"/><stop offset=".4" stop-color="#fcfffb"/>
        <stop offset="1" stop-color="#83ac9e"/>
      </linearGradient>
    </defs>
    <g stroke="${c.glassEdge}" stroke-linejoin="round" stroke-width="1.4">
      <path d="M26 166L98 100H392L320 166Z" fill="#d6e9df"/>
      <path d="M320 166L392 100V176L320 242Z" fill="#9fc4b6"/>
      ${channels.map(x => `<path d="M${x-24} 166l72-66h48l-72 66-24 42Z" fill="#84b2a4"/>`).join("")}
      ${channels.map(x => `
        <path d="M${x-12} 162l116-106a17 17 0 0 1 24 26l-116 106Z" fill="url(#fau-fiber)"/>
        ${wire(`M${x+116} 69L${x} 175`,"data")}
      `).join("")}
      <path d="M26 166${grooves(channels,166,24,42)}H320V242H26Z" fill="url(#optics-glass)"/>
      <path class="fau-bond" d="M26 158H320V166${channels.slice().reverse().map(x=>`H${x+24}L${x} 208L${x-24} 166`).join("")}H26Z" fill="#eaba69" stroke="none"/>
      ${channels.map(x => `<circle cx="${x}" cy="175" r="17" fill="#fffdf7"/>${dot(x,175,c.data,5)}`).join("")}
    </g>
    ${label(173,233,"玻璃 V 溝基座",{anchor:"middle",minor:true})}
    ${line("M34 107V154M312 107V154",c.line,1.2,"4 5")}
    <g class="fau-lid" stroke="${c.shellEdge}" stroke-width="1.4" stroke-linejoin="round">
      <path d="M26 79L98 13H392L320 79Z" fill="#f0dfb9" fill-opacity=".87"/>
      <path d="M320 79L392 13V37L320 103Z" fill="#c9b18b"/>
      <path d="M26 79H320V103H26Z" fill="url(#optics-metal)"/>
      ${label(173,97,"玻璃上蓋",{anchor:"middle",minor:true})}
    </g>
    ${label(182,275,"四芯光纖陣列",{anchor:"middle"})}
    <g class="fau-end">
      ${box(480,102,326,30,{fill:"url(#optics-metal)",edge:c.shellEdge,r:2})}
      ${label(643,123,"上蓋",{anchor:"middle",minor:true})}
      <path d="M480 132H806V148${ends.slice().reverse().map(x=>`H${x+29}L${x} 197L${x-29} 148`).join("")}H480Z" fill="#eaba69" opacity=".85"/>
      <path d="M480 148${grooves(ends,148,29,49)}H806V236H480Z" fill="url(#optics-glass)" stroke="${c.glassEdge}" stroke-width="1.7" stroke-linejoin="round"/>
      ${ends.map(x => `<circle cx="${x}" cy="154" r="22" fill="#fffef9" stroke="${c.glassEdge}" stroke-width="1.8"/>${dot(x,154,c.data,5.5)}`).join("")}
      ${line("M603 146V67M683 146V67",c.line,1.2,"4 4")}
      ${line("M603 78H683M611 74L603 78L611 82M675 74L683 78L675 82")}
      ${label(643,59,"纖芯節距",{anchor:"middle",minor:true})}
      ${line("M563 141V75H519")}
      ${label(479,65,"固定膠",{minor:true})}
      ${line("M763 147V81H808")}
      ${label(760,68,"纖芯",{minor:true})}
      ${line("M784 161L823 185H851")}
      ${label(819,210,"包層",{minor:true})}
      ${label(643,224,"V 溝基座",{anchor:"middle",minor:true})}
      ${label(643,275,"組裝後的研磨端面",{anchor:"middle"})}
    </g>
  `,[0,0,880,290]);
}

function glassOpticsDrawing() {
  return svg("glass-optics","接收端剖面。光纖出射的光束經微透鏡準直，稜鏡把光折向 PIC 上的光柵。",`
    ${box(36,92,238,87,{fill:"#e4e0d2",edge:"#938b77"})}
    ${box(50,101,208,24,{fill:"url(#optics-metal)",edge:c.shellEdge,r:3})}
    ${label(154,119,"FAU 玻璃上蓋",{anchor:"middle",minor:true})}
    ${box(53,130,221,20,{fill:"#d7e6e0",edge:c.glassEdge,r:3})}
    ${label(153,172,"V 溝基座",{anchor:"middle",minor:true})}
    <path d="M362 90Q420 140 362 190Q337 140 362 90Z" fill="#a5cabe" stroke="${c.glassEdge}" stroke-width="2"/>
    <path d="M509 78H588L711 201V207H509Z" fill="#c3dfd3" stroke="${c.glassEdge}" stroke-width="2"/>
    <path d="M274 140L373 107H616L682 173V217H616V173H373Z" fill="#399f7b" opacity=".2"/>
    ${line("M274 140L373 107H616V217M274 140L373 173H682V217",c.data,1.6)}
    ${line("M588 79L710 201",c.line,4)}
    ${box(485,218,341,46,{fill:c.pic,edge:c.glassEdge})}
    ${repeated(13,i=>line(`M${613+i*6} 218v10`,c.copper,2.5))}
    ${wire("M66 140H649V218Q658 242 687 242H766","data")}
    ${label(779,249,"PIC",{minor:true})}
    ${label(113,76,"光纖出光",{minor:true})}
    ${label(370,70,"微透鏡",{anchor:"middle"})}
    ${label(447,97,"平行光束",{anchor:"middle",minor:true})}
    ${label(610,58,"反射稜鏡",{anchor:"middle"})}
    ${line("M612 98H739")}
    ${label(747,104,"反射面",{minor:true})}
    ${line("M689 217H737V191")}
    ${label(722,181,"表面光柵",{minor:true})}
    ${label(41,238,"綠色光帶顯示光束寬度的變化。",{minor:true})}
  `,[10,14,845,270]);
}
function glassWaveguideDrawing(){return svg("glass-waveguide","\u73BB\u7483\u6CE2\u5C0E\u628A PIC \u7AEF\u7684\u5149\u5C0E\u5411\u5C01\u88DD\u908A\u7DE3\u8207 FAU",`
    ${box(158,132,580,118,{fill:"#deeee5",edge:c.glassEdge,r:5})}
    ${box(114,76,208,54,{fill:c.pic,edge:c.glassEdge})}${label(218,103,"PIC \u6CE2\u5C0E\u5C64",{anchor:"middle"})}
    ${box(753,141,154,79,{fill:"#e9dcc5",edge:c.shellEdge})}${label(826,162,"\u908A\u7DE3 FAU",{anchor:"middle",minor:!0})}
    ${wire("M131 119 H253 Q302 119 307 152 Q312 175 350 175 H886","data")}
    ${wire("M336 194 H886","data",!1)}${wire("M336 213 H886","data",!1)}
    ${line("M310 148 L370 95 H515")}${label(379,84,"PIC \u2194 \u73BB\u7483\u7684\u904E\u6E21\u8026\u5408",{minor:!0})}
    ${label(502,240,"\u6CE2\u5C0E\u57CB\u5728\u73BB\u7483\u8868\u9762\u4EE5\u4E0B",{anchor:"middle",minor:!0})}
    ${line("M592 170 V133 H670")}${label(670,124,"\u7368\u7ACB\u5149\u8DEF\uFF0F\u53EF\u505A\u6247\u51FA",{minor:!0})}
    ${label(158,285,"離子交換或雷射直寫可在玻璃內形成波導。",{minor:!0})}
  `,[91,56,835,246])}function glassCoreDrawing() {
  return svg("glass-core","電性玻璃核心載板剖面。ABF 增層微孔與銅 TGV 連接上下重佈線和 BGA。資料電路由 ASIC 經 EIC 到 PIC。PIC 的光路另外經 FAU 與光纖耦合。",`
    ${box(124,138,689,83,{fill:"#deeee5",edge:c.glassEdge})}
    ${box(124,111,689,27,{fill:"#ebe0c7",edge:c.shellEdge,r:3})}
    ${box(124,221,689,29,{fill:"#ebe0c7",edge:c.shellEdge,r:3})}
    ${box(124,273,689,29,{fill:"#bba98a",edge:"#8a785d",r:3})}
    ${repeated(11,i=>dot(144+i*62,262,c.copper,i===2 ? 12 : 11))}
    <rect class="oe-boundary" x="353" y="24" width="292" height="79" rx="8"/>
    ${box(133,51,146,45,{fill:"#45413b",edge:"#3a332b"})}
    ${box(378,51,109,45,{fill:c.eic,edge:c.shellEdge})}
    ${box(521,51,108,45,{fill:c.pic,edge:c.glassEdge})}
    ${label(206,79,"交換 ASIC",{anchor:"middle",dark:true})}
    ${label(432,79,"EIC",{anchor:"middle"})}
    ${label(575,79,"PIC",{anchor:"middle"})}
    ${label(499,44,"光引擎 OE",{anchor:"middle",minor:true})}
    ${box(697,62,85,30,{fill:"#e6dcc7",edge:c.shellEdge,r:4})}
    ${box(781,70,87,14,{fill:"#eee5d2",edge:c.shellEdge,r:7})}
    ${label(739,53,"FAU",{anchor:"middle",minor:true})}
    ${label(820,112,"光纖",{minor:true})}
    ${wire("M629 77H861","data")}

    ${wire("M246 96V126H398V96","electrical")}
    ${wire("M466 96V126H545V96","electrical")}
    ${line("M165 96V118H219V242H268V253",c.copper,5)}
    <path d="M212 119h14l-3 19h-8zm3 102h8l3 20h-14z" fill="#a96740"/>
    ${box(213,138,12,83,{fill:"#ad6845",edge:"#854c36",r:2})}
    ${line("M125 126h-14M125 235h-14")}
    ${label(103,131,"上層 RDL",{minor:true,anchor:"end"})}
    ${label(103,240,"下層 RDL",{minor:true,anchor:"end"})}
    ${line("M233 181H251",c.copper)}
    ${label(258,187,"銅 TGV",{minor:true})}
    ${label(495,186,"玻璃核心",{anchor:"middle"})}
    ${label(783,130,"ABF 增層",{minor:true,anchor:"end"})}
    ${label(783,242,"ABF 增層",{minor:true,anchor:"end"})}
    ${label(827,269,"BGA",{minor:true})}
    ${label(756,295,"主板 PCB",{minor:true,anchor:"end"})}
    ${label(128,335,"紫色為短距資料電路，銅色為載板供電示例。",{minor:true})}
  `,[20,12,875,340]);
}

const glassViews = {
  fau:{
    title:"FAU 與 V 溝", draw:glassFauDrawing,
    description:[
      "四根光纖如何一起對準？",
      "光纖陣列單元（FAU）讓整排光纖一起對準晶片。圖中每道 V 溝托住一根光纖，組裝時用玻璃上蓋和膠材固定光纖，再研磨端面。",
      "相鄰兩個纖芯中心的距離叫節距。若光纖節距和晶片上耦合器的間距有差異，即使第一芯對準，偏差也會沿著整排累積。組裝後要逐芯量測耦合損耗。",
      [5,36]
    ]
  },
  optics:{
    title:"微透鏡與稜鏡",draw:glassOpticsDrawing,
    description:[
      "微透鏡調整光束，稜鏡改變方向",
      "從接收端看，光離開光纖後會發散。微透鏡讓光束接近平行，反射稜鏡再把光折向晶片表面的光柵。多通道設計可把多顆微透鏡排成陣列（MLA）。",
      "這裡只畫一芯。透鏡位置、焦距和反射面角度都會影響進入光柵的光功率。下方的 GC 水平折轉圖則從發射端示範這個原理。",
      [5,18,22,36,61]
    ]
  },
  waveguide:{
    title:"玻璃光波導",draw:glassWaveguideDrawing,
    description:[
      "玻璃內的波導把光送到封裝邊緣",
      "離子交換或飛秒雷射直寫可改變玻璃的局部折射率，形成埋在玻璃內的光波導。圖中從 PIC 出光，經耦合轉進玻璃波導，再由邊緣 FAU 對準光纖陣列。",
      "這是出光方向。下方「同一片玻璃裡」以相反的接收方向示範，並帶入電路與 TGV。工程上還須確認兩端耦合損耗、彎曲損耗與通道串音。",
      [5,19,20,36]
    ]
  },
  core:{
    title:"玻璃核心／TGV",draw:glassCoreDrawing,
    description:[
      "玻璃核心承擔載板的支撐與電互連",
      "這張圖示範電性玻璃核心載板，光由 PIC 經邊緣 FAU 另行出纖。上層 RDL 連接交換 ASIC、EIC 與 PIC。另一路供電由主板經 BGA 焊球、下層 RDL、增層微孔及銅 TGV 送至上層。",
      "ABF 是這張剖面採用的介電增層範例。下方「同一片玻璃裡」展示的是另一種構型：玻璃作為中介層，另外整合玻璃波導，把資料光從光纖送入 PIC，並保留獨立的電性 TGV。",
      [3,19,20,21]
    ]
  }
};

function gratingDirectDrawing() {
  return svg("coupling","表面光柵直接對準上方略傾斜的光纖陣列。光從晶片波導由表面光柵出射，再進入光纖。",`
    ${box(123,221,705,44,{fill:"#c9b99d",edge:c.shellEdge,r:4})}
    ${box(256,159,379,58,{fill:c.pic,edge:c.glassEdge,part:"pic",r:4})}
    ${label(147,249,"封裝基板",{minor:true})}
    ${label(315,205,"PIC 晶片波導",{minor:true})}
    ${repeated(7,i=>line(`M${514+i*6} 158v10`,c.copper,2))}
    <g transform="rotate(12 548 95)">
      ${box(510,31,76,66,{fill:"#e4ece1",edge:c.glassEdge,r:4})}
      ${box(541,16,14,81,{fill:"#c5d9ce",edge:c.glassEdge,r:3})}
    </g>
    ${line("M534 149V111",c.line,1.2,"4 4")}
    ${wire("M312 176H503L534 159L548 95L564 19","data")}
    ${line("M574 60H628")}
    ${label(639,65,"FAU 傾斜直耦",{minor:true})}
    ${line("M557 162H610")}
    ${label(622,167,"GC 表面光柵",{minor:true})}
    ${label(498,108,"表面法線",{minor:true,anchor:"end"})}
  `,[100,0,749,280]);
}

function couplingDrawing(vertical) {
  const stack = `${box(123,221,705,44,{fill:"#c9b99d",edge:c.shellEdge,r:4})}
    ${box(256,159,335,58,{fill:c.pic,edge:c.glassEdge,part:"pic",r:4})}
    ${label(316,203,"矽光子晶片 PIC",{minor:true})}
    ${label(142,249,"封裝基板",{minor:true})}`;

  if (vertical) {
    return svg("coupling","GC 水平折轉。表面光柵向上出光，反射稜鏡把光導向右側水平放置的 FAU。",stack+`
      ${box(468,53,337,54,{fill:"#e3eadf",edge:c.glassEdge})}
      ${box(526,69,257,22,{fill:"#d3e6dc",edge:c.glassEdge,r:3})}
      ${label(648,44,"FAU 與光纖",{minor:true,anchor:"middle"})}
      <path d="M461 54H534L475 118H431Z" fill="#d3e8de" stroke="${c.glassEdge}" stroke-width="2"/>
      ${line("M485 68L455 92",c.line,3)}
      ${repeated(7,index=>line(`M${434+index*6} 158v9`,c.copper,2))}
      ${wire("M327 175H449L454 159L470 80H783","data")}
      ${line("M478 152H627V128")}
      ${label(645,132,"GC 表面光柵",{minor:true})}
      ${label(249,78,"反射稜鏡",{minor:true})}${line("M349 73H450")}
    `,[100,16,749,265]);
  }

  return svg("coupling","端面耦合示意：矽波導向晶片端面收窄，光模場擴展並與 FAU 內的光纖纖芯對準",stack+`
    ${box(614,140,211,73,{fill:"#e3eadf",edge:c.glassEdge})}
    ${box(614,162,197,26,{fill:"#c5d9ce",edge:c.glassEdge,r:2})}
    <path class="coupling-mode-fill" d="M376 172H449C500 172 550 160 591 160L614 162H803V186H614L591 188C550 188 500 176 449 176H376Z"/>
    <path class="coupling-core" d="M328 170H445L589 173V175L445 178H328Z"/>
    ${line("M589 174H804",c.data,2)}
    <path class="wire flow data coupling-centerline" d="M328 174H804"/>
    ${label(661,123,"FAU 固定光纖",{minor:true})}
    ${label(715,208,"光纖纖芯",{minor:true,anchor:"middle"})}
    ${line("M714 187V192")}
    ${line("M483 171V120H426")}
    ${label(417,125,"反錐形矽芯（SSC）",{minor:true,anchor:"end"})}
    ${line("M548 165L557 149V125")}
    ${label(510,112,"光模場擴展",{minor:true})}
    ${line("M592 193V208M613 193V208M593 204H612")}
    ${line("M602 208V243H644")}
    ${label(654,249,"EC 端面間距",{minor:true})}
  `,[100,87,749,195]);
}

const couplingViews = {
  edge: {
    title:"<span>EC FAU</span> 端面耦合", draw:()=>couplingDrawing(false),
    description:[
      "矽芯向端面收窄，光模場向外擴展",
      "端面耦合器（EC）讓光從晶片側面出射。圖中的反錐形矽波導是一種模場尺寸轉換器（SSC）。矽芯逐漸收窄，光場向周圍介電層擴展，更容易與右側光纖的模場重疊。",
      "淡綠區域示意光場，深色輪廓是矽芯。FAU 讓光纖平行於晶片，圖中放大其中一芯。組裝時需控制橫向偏移、高度差、端面角度和間距。",
      [5,6,19,36,62]
    ]
  },
  direct: {
    title:"<span>GC FAU</span> 上方直耦", draw:gratingDirectDrawing,
    description:[
      "光纖從晶片上方直接對準光柵",
      "光柵耦合器（GC）以繞射把波導裡的光導向上方。以略傾斜的光纖直接收光為例，FAU 本身也跟著傾斜。精確沿表面法線的直耦可透過專門的光柵設計實現，角度依產品而定。",
      "圖中的虛線是晶片表面法線，傾斜角度為示意。組裝要管控角度與高度，並依工作波長及偏振驗證耦合損耗。",
      [5,15,36,61]
    ]
  },
  vertical: {
    title:"<span>GC FAU</span> 水平折轉", draw:()=>couplingDrawing(true),
    description:[
      "稜鏡讓光纖平放，光仍從晶片表面出射",
      "光從晶片表面的光柵耦合器（GC）出射。稜鏡把往上的光折轉成與封裝基板平行的方向，因此 FAU 可以水平放置，順著封裝邊緣出纖。",
      "折轉可降低出纖高度，但稜鏡的角度誤差會讓光斑偏移。安裝後要逐芯確認耦合損耗，並檢查工作波段內的反射。",
      [5,15,18,22,36,61]
    ]
  }
};
function cutawayDrawing(e){const t=e?32:0,a=444-t,s=496+t,o=l=>`M108 85 H${a-36} Q${a-10} 85 ${a-10} ${l} H${a}`,n=l=>`M${s} ${l} H${s+10} Q${s+10} 269 ${s+45} 269 H834`;return svg("cutaway","\u4E92\u76F8\u53CD\u5411\u914D\u7F6E\u7684\u53CD\u5C04\u5F0F\u63D2\u82AF\uFF0C\u8F38\u51FA\u5149\u675F\u7A7F\u904E\u7A7A\u9699\u5F8C\u805A\u7126\u5230\u63A5\u6536\u5149\u7E96",`
    ${box(77,58,a-77,150,{fill:"#e9d8b7",edge:"#a58753"})}
    ${box(s,149,864-s,152,{fill:"#e9d8b7",edge:"#a58753"})}
    ${box(88,76,a-141,17,{fill:"#d8e6de",edge:c.glassEdge,r:4})}
    ${box(s+52,261,850-s-52,16,{fill:"#d8e6de",edge:c.glassEdge,r:4})}
    <path d="M${a-115} 81 H${a-29} L${a} 143 V190 H${a-48}Z" fill="#c9e1d3" opacity=".9" stroke="${c.glassEdge}" stroke-width="1.5"/>
    <path d="M${s+115} 273 H${s+29} L${s} 203 V155 H${s+48}Z" fill="#c9e1d3" opacity=".9" stroke="${c.glassEdge}" stroke-width="1.5"/>
    ${line(`M${a-69} 91 Q${a-32} 92 ${a-12} 142`,c.ink,3)}
    ${line(`M${s+12} 205 Q${s+28} 256 ${s+69} 262`,c.ink,3)}
    ${line(`M${a} 151 V193 M${s} 151 V193`,c.glassEdge,4)}
    ${e ? "" : `<path d="M${a} 155H${s}V184H${a}Z" fill="#81c5a7" fill-opacity=".28"/>`}
    ${[156,165,174,183].map(l=>line(o(l),c.data,1.3)+line(n(l),c.data,1.3)).join("")}
    ${[156,165,174,183].map(l=>line(`M${a} ${l} H${s}`,c.data,1.4,e?"3 5":"")).join("")}
    ${wire(o(170),"data")}${wire(n(170),"data",!e)}
    ${e?"":wire(`M${a} 170 H${s}`,"data")}
    ${label(127,48,"\u767C\u5C04\u7AEF\u5149\u7E96",{minor:!0})}
    ${label(a-111,229,"\u6298\u8FD4\uFF0F\u6E96\u76F4\u53CD\u5C04\u9762",{anchor:"middle",minor:!0})}
    ${label(s+104,132,"\u63A5\u6536\u5074\u53CD\u5C04\u9762\u8207\u805A\u7126",{anchor:"middle",minor:!0})}
    ${line(`M${a} 139 V112 H${s} V139`)}
    ${label(470,101,e?"\u63D2\u82AF\u5206\u96E2":"\u7A7A\u6C23\u9593\u9699",{anchor:"middle",minor:!0})}
    ${line(`M${a} 193 V253 H${a-23}`)}${label(a-28,258,"\u5149\u5B78\u7A97\u53E3\uFF0F\u53EF\u7528 AR \u934D\u819C",{anchor:"end",minor:!0})}
    ${label(650,324,"\u63A5\u6536\u7AEF\u5149\u7E96",{minor:!0})}
    ${label(93,325,"\u55AE\u82AF\u3001\u6298\u8FD4\u5F0F\u5E7E\u4F55\u793A\u610F\u3002\u91CF\u7522\u4EF6\u70BA\u591A\u82AF\u9663\u5217\u3002",{minor:!0})}
  `,[58,25,825,315])}const cutawayViews={mated:{title:"\u63A5\u5408",draw:()=>cutawayDrawing(!1),description:["\u5149\u5B78\u9762\u9694\u8457\u7A7A\u6C23\u63A5\u5408","\u7B2C\u4E00\u5074\u7684\u6298\u8FD4\u5149\u5B78\u5C07\u5C0F\u5149\u6591\u8F49\u6210\u5BEC\u5149\u675F\uFF1B\u5149\u7A7F\u904E\u7A7A\u6C23\u9593\u9699\u5F8C\uFF0C\u7531\u53E6\u4E00\u5074\u6298\u8F49\u4E26\u805A\u7126\u56DE\u5149\u7E96\u3002\u5149\u5B78\u7A97\u53EF\u80FD\u4F7F\u7528\u6297\u53CD\u5C04\u934D\u819C\uFF0C\u5C0E\u5F15\u7D50\u69CB\u5247\u8CA0\u8CAC\u91CD\u8907\u5C0D\u4F4D\u3002","\u5716\u70BA\u6298\u8FD4\u89C0\u5FF5\u5716\u3002\u5BE6\u969B\u53EF\u63A1\u66F2\u9762\u53CD\u5C04\u3001\u5FAE\u900F\u93E1\u7B49\u4E0D\u540C\u5149\u5B78\u7D50\u69CB\uFF1B\u591A\u82AF\u5C3A\u5BF8\u548C IL\uFF0FRL \u4EE5\u7279\u5B9A\u6599\u865F\u8207\u6E2C\u8A66\u689D\u4EF6\u70BA\u6E96\u3002",[1,8,9,23]]},open:{title:"\u5206\u96E2",draw:()=>cutawayDrawing(!0),description:["\u63A5\u982D\u5206\u958B\u6642\uFF0C\u5B9A\u4F4D\u6A5F\u69CB\u96E2\u958B\u8A2D\u8A08\u4F4D\u7F6E","\u5169\u5074\u5149\u5B78\u7A97\u548C\u53CD\u5C04\u7D50\u69CB\u4ECD\u5404\u81EA\u5B8C\u6574\uFF0C\u63A5\u6536\u7AEF\u96E2\u958B\u6B63\u5E38\u63A5\u5408\u7684\u9593\u9699\u8207\u516C\u5DEE\u7BC4\u570D\u3002\u5716\u4E0A\u7684\u865B\u7DDA\u7528\u4F86\u6307\u51FA\u539F\u672C\u63A5\u7E8C\u7684\u4F4D\u7F6E\u3002","\u91CF\u7522\u9700\u7528\u591A\u6279\u6B21\u4E92\u63D2\u3001\u91CD\u8907\u63D2\u62D4\u3001\u6EAB\u6FD5\u5FAA\u74B0\u53CA\u7AEF\u9762\u72C0\u614B\uFF0C\u9A57\u8B49\u6BCF\u82AF\u63D2\u5165\u640D\u8017\u3001\u56DE\u6CE2\u640D\u8017\u548C\u53EF\u9760\u5EA6\u3002",[1,7,9,23]]}};function topicMarkup([e,t,a]){return`<article class="topic"><h4>${e}</h4><p>${t} ${referenceLinks(a)}</p></article>`}byId("marketDrivers").innerHTML=marketDrivers.map(topicMarkup).join("");function diagramDescription([e,t,a,s]){return`<h3>${e}</h3><p>${t}<span class="tech-note"><strong>\u5DE5\u7A0B\u89C0\u5BDF</strong>\u3000${a} ${referenceLinks(s)}</span></p>`}function diagramTabs(e,t,a){e.innerHTML=Object.entries(t).map(([s,o])=>`<button type="button" data-view="${s}">${o.title}</button>`).join(""),e.addEventListener("click",s=>{const o=s.target.closest("button");o&&a(o.dataset.view)})}
function bindDiagram(name, views, initial) {
  const modes = byId(name+"Modes");
  const drawing = byId(name+"Diagram");
  const detail = byId(name+"Detail");
  function select(key) {
    const view = views[key];
    setPressed(modes,"view",key);
    drawing.innerHTML = view.draw();
    if (drawing.classList.contains("zoomed")) drawing.scrollLeft = 0;
    detail.innerHTML = diagramDescription(view.description);
    if (name === "glass") {
      fauToggle.hidden = key !== "fau";
      if (key === "fau") {
        setFauLid(false);
        fitFauDiagram();
        detail.insertAdjacentHTML("beforeend", '<a class="study-link" href="#chip-coupling">比較 EC 與 GC 的出光方式</a>');
      }
    }
  }
  diagramTabs(modes, views, select);
  select(initial);
  return select;
}

const fauToggle = byId("fauToggle");
const compactFau = matchMedia("(max-width: 580px)");
function fitFauDiagram() {
  const diagram = byId("glassDiagram");
  const end = diagram.querySelector(".fau-end");
  if (!end) return;
  const stack = compactFau.matches;
  end.ownerSVGElement.setAttribute("viewBox", stack ? "0 0 440 580" : "0 0 880 290");
  end.setAttribute("transform", stack ? "translate(-440 290)" : "translate(0 0)");
}
function setFauLid(closed) {
  byId("glassDiagram").querySelector(".fau-lid").classList.toggle("closed",closed);
  fauToggle.textContent = closed ? "拆開 FAU" : "組合 FAU";
}
fauToggle.addEventListener("click", () => setFauLid(!byId("glassDiagram").querySelector(".fau-lid.closed")));
compactFau.addEventListener("change",fitFauDiagram);
const selectGlass = bindDiagram("glass",glassViews,"fau");
const selectCoupling = bindDiagram("coupling",couplingViews,"edge");
const couplingRoutes = {vertical:"gc-folded", direct:"gc-direct", edge:"ec-edge"};
const couplingButtons = byId("couplingModes");
for (const button of couplingButtons.querySelectorAll("button[data-view]")) {
  button.id = couplingRoutes[button.dataset.view];
}
couplingButtons.addEventListener("click", event => {
  const button = event.target.closest("button[data-view]");
  if (button && Object.values(couplingRoutes).includes(location.hash.slice(1))) {
    history.replaceState(history.state, "", "#"+button.id);
  }
});
bindDiagram("cutaway",cutawayViews,"mated");

function revealCouplingTarget() {
  const view = Object.keys(couplingRoutes).find(key => "#"+couplingRoutes[key] === location.hash);
  if (view) selectCoupling(view);
  if (location.hash === "#coupling-cases") byId("coupling-cases").open = true;
  if (location.hash === "#fau-array") selectGlass("fau");
}
window.addEventListener("hashchange",revealCouplingTarget);
document.addEventListener("click", e => {
  const target = e.target.closest('a[href="#coupling-cases"],a[href="#fau-array"],.case-links a');
  if (target && target.hash === location.hash) revealCouplingTarget();
});
revealCouplingTarget();
const diagramZoom = matchMedia("(max-width: 740px) and (pointer: coarse)");
for (const diagram of document.querySelectorAll(".engineering-diagram")) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "diagram-magnify";
  button.setAttribute("aria-controls", diagram.id);
  diagram.previousElementSibling.append(button);

  function setZoom(zoomed) {
    diagram.classList.toggle("zoomed", zoomed);
    if (zoomed) diagram.scrollLeft = 0;
    button.setAttribute("aria-pressed", String(zoomed));
    button.textContent = zoomed ? "縮回全圖" : "放大圖面";
    if (zoomed) {
      diagram.tabIndex = 0;
      diagram.setAttribute("aria-label", "已放大示意圖，可水平捲動");
    } else {
      diagram.removeAttribute("tabindex");
      diagram.removeAttribute("aria-label");
      diagram.scrollLeft = 0;
    }
  }

  function syncZoom() {
    button.hidden = !diagramZoom.matches;
    if (button.hidden) setZoom(false);
  }

  button.addEventListener("click", () => setZoom(!diagram.classList.contains("zoomed")));
  diagramZoom.addEventListener("change", syncZoom);
  setZoom(false);
  syncZoom();
}
const marketViews={cpo:{title:"CPO \u5149\u5F15\u64CE",heading:"LightCounting \u7684 CPO \u5F15\u64CE\u9810\u6E2C",intro:"\u6DB5\u84CB scale-up \u548C scale-out \u7684 CPO \u5F15\u64CE\uFF0C\u767C\u5E03\u65BC 2025 \u5E74 12 \u6708\u3002",labels:["2030E"],values:[[100,"US$100 \u5104"]],metrics:["2030E \u7D04 1 \u5104\u500B CPO \u57E0","\u53E3\u5F91\u70BA CPO \u5149\u5F15\u64CE"],foot:"這項預測涵蓋機櫃內和機櫃間的光引擎。若機櫃內更多短距離連線沿用銅纜，需要的光引擎數量就會減少。",refs:[30,31]},combined:{title:"CPO\uFF0FNPO \u5408\u8A08",heading:"\u5168\u7403 CPO\uFF0FNPO \u92B7\u552E\u984D",intro:"Frost &amp; Sullivan \u59D4\u8A17\u7814\u7A76\u7684\u516C\u958B\u7BC0\u9304\uFF0C\u55AE\u4F4D\u70BA\u4EBA\u6C11\u5E63\u5104\u5143\u3002E \u70BA\u9810\u4F30\u5E74\u3002",labels:["2025","2026E","2027E","2028E","2029E","2030E"],values:[[6,"6 \u5104"],[30,"30 \u5104"],[129,"129 \u5104"],[507,"507 \u5104"],[1080,"1,080 \u5104"],[2042,"2,042 \u5104"]],metrics:["2026E\u20132030E CAGR 186.9%","2026E \u5F9E\u4EBA\u6C11\u5E63 30 \u5104\u5143\u8D77\u7B97"],foot:"這份發行人委託的研究將 CPO 與 NPO 合併估算。年複合成長率以 2026 年為起點，圖表中的年度金額已四捨五入。",refs:[32]},ebo:{title:"EBO \u5E02\u5834\u53CA\u71DF\u6536",heading:"3M \u7BA1\u7406\u5C64\u7684 EBO \u71DF\u6536\u5C55\u671B",intro:"2026 \u5E74\u7B2C\u4E09\u5B63\u6CD5\u8AAA\u767C\u8A00\u3002\u5716\u8868\u55AE\u4F4D\u70BA\u767E\u842C\u7F8E\u5143\uFF0C\u5C55\u793A 3M \u55AE\u4E00\u516C\u53F8\u7684\u71DF\u6536\u5C55\u671B\u3002",labels:["2026E","2027E"],values:[[40,"\u7D04 40"],[80,"80\u2013100",100]],metrics:["2027E \u8F03 2026E +100%\uFF5E+150%","2028 \u5E74\u524D\u5F8C TAM \u7D04 US$20 \u5104"],foot:"\u5E74\u589E\u7387\u7528 2027 \u5E74 8,000 \u842C\u81F3 1 \u5104\u7F8E\u5143\u548C 2026 \u5E74\u7D04 4,000 \u842C\u7F8E\u5143\u63DB\u7B97\uFF0C\u5169\u5E74\u90FD\u662F\u6CD5\u8AAA\u5C55\u671B\u3002US$20 \u5104\u662F\u7BA1\u7406\u5C64\u5C0D 2028 \u5E74\u524D\u5F8C\u53EF\u670D\u52D9\u5E02\u5834\u7684\u4F30\u8A08\uFF0C\u4EE5\u7368\u7ACB\u6307\u6A19\u986F\u793A\u3002",refs:[28,29,33]}};byId("marketOverview").innerHTML=marketCards.map(([e,t,a,s])=>`<article class="market-metric"><h3>${e}</h3><strong>${t}</strong><p>${a} ${referenceLinks(s)}</p></article>`).join("");const marketModes=byId("marketModes");function showMarket(e){const t=marketViews[e];setPressed(marketModes,"view",e);const a=Math.max(...t.values.map(([o,,n])=>n??o)),s=t.values.map(([o,n,l],p)=>{const u=t.labels[p].endsWith("E"),M=o/a*100,E=l?`<span class="bar-fill range" style="left:${M}%;width:${(l-o)/a*100}%"></span>`:"";return`<div class="bar-row"><span>${t.labels[p]}</span><div class="bar-track" aria-hidden="true"><span class="bar-fill${u?" estimate":""}" style="width:${M}%"></span>${E}</div><strong>${n}</strong></div>`}).join("");byId("marketView").innerHTML=`<div class="market-body"><h3>${t.heading}</h3><p>${t.intro}</p>
    <div class="bar-grid" role="group" aria-label="${t.heading}\u5E74\u5EA6\u6578\u503C">${s}</div>
    <div class="market-numbers">${t.metrics.map(o=>`<span>${o}</span>`).join("")}</div>
    <p class="market-annotation">${t.foot} ${referenceLinks(t.refs)}</p></div>`}diagramTabs(marketModes,marketViews,showMarket),showMarket("combined");const plateInk="#36312b",goldPlate="#e8d6ae",slatePlate="#655b6e",greenPlate="#16866b",blueGlass="#dcece3",copperFill="#b76746";function drawingFrame(e,t,a,s=350,width=680){return`<svg class="journey-svg" viewBox="0 0 ${width} ${s}" role="img" aria-labelledby="${e}-svg-title">
    <title id="${e}-svg-title">${t}</title>
    <defs><pattern id="${e}-dot-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1" fill="#ac987269"/></pattern></defs>
    <g class="drawing-background"><rect width="${width}" height="${s}" fill="#f7f2e7"/><rect width="${width}" height="${s}" fill="url(#${e}-dot-grid)"/></g>${a}</svg>`}function diagramWords(e,t,a,s={}){const{minor:o=!1,light:n=!1,align:l="start"}=s;return`<text x="${e}" y="${t}" text-anchor="${l}" class="${o?"svg-small":"svg-title"}${n?" svg-light":""}">${a}</text>`}function block(e,t,a,s,o,n="metal",l="",baseline){const p={metal:["#45413a","#3a342c"],gold:[goldPlate,"#9f7b43"],green:[blueGlass,"#5d9180"],paper:["#fffaf0","#ac9872"],slate:["#e6e0e8","#84768a"]},[u,M]=p[n],E=baseline??t+s/2+(l?-3:7),f=n==="metal";return box(e,t,a,s,{fill:u,edge:M,r:7})+diagramWords(e+a/2,E,o,{light:f,align:"middle"})+(l?diagramWords(e+a/2,E+24,l,{minor:!0,light:f,align:"middle"}):"")}function trace(e,t,a=!0){const s={electrical:slatePlate,data:greenPlate,laser:"#b07e2b",heat:"#ae5347"},o={electrical:"#ded1e7",data:"#c7f9de",laser:"#ffedbe",heat:"#ffdbd1"};return`<path class="signal-solid" d="${e}" stroke="${s[t]}"/>${a?`<path class="signal-motion" d="${e}" stroke="${o[t]}"/>`:""}`}function optionFrame(e,t,a,s,o){return`<rect x="${e}" y="${t}" width="${a}" height="${s}" rx="10" fill="#fff9ed" fill-opacity=".88" stroke="#957641" stroke-width="1.8" stroke-dasharray="6 5"/>${diagramWords(e+13,t+24,o,{minor:!0})}`}function viaCore(e,t,a,s,{kind:o="solid"}={}){const l=e+a*.52,p=`M${l-25} ${t} L${l-15} ${t+s*.5} L${l-25} ${t+s} H${l+25} L${l+15} ${t+s*.5} L${l+25} ${t}Z`;return box(e,t,a,s,{fill:blueGlass,edge:"#659584",r:3})+`<path d="${p}" fill="${o==="solid"?copperFill:"#f7f2e7"}" stroke="${o==="hole"?"#7f9f8f":o==="seed"?"#b38a41":copperFill}" stroke-width="${o==="lined"?7:o==="seed"?3:1.4}"/>`}function opticalInterfaceDrawing() {
  return drawingFrame("guide-optical",
    "Bailly 的公開光路從 PIC 經 BFC，再由機內光纖接到面板雙工 LC。下方的通用示意中，FAU 定位光纖陣列，BFC 標出接合介面，兩者可位於同一組件區域。",
    `
      ${box(24,16,632,116,{fill:"#efe7d4",edge:"#a18d68",r:10})}
      ${diagramWords(42,43,"Bailly 公開光路")}
      ${block(42,58,116,53,"PIC 出光","metal")}
      ${block(221,58,149,53,"BFC 接合","green")}
      ${block(507,58,131,53,"面板 LC","paper")}
      ${trace("M158 85H221 M370 85H507","data")}
      ${diagramWords(438,75,"機內光纖",{minor:true,align:"middle"})}
      ${line("M296 113V153","#a18d68",1.6,"4 4")}

      ${box(24,153,632,174,{fill:"#fbf7ed",edge:"#b6a17b",r:10})}
      ${diagramWords(42,182,"光纖介面")}
      ${diagramWords(638,181,"通用整合示意",{minor:true,align:"end"})}
      ${box(62,202,350,68,{fill:"#f0e4ce",edge:"#a28d67",r:8})}
      ${box(414,202,201,68,{fill:"#eadac1",edge:"#a28d67",r:8})}
      ${box(152,209,172,54,{fill:"#d5e8df",edge:"#568576",r:6})}
      ${[222,236,250].map(y=>line(`M86 ${y}H589`,"#247758",2)).join("")}
      ${line("M413 202V270","#805e32",2.5,"4 4")}
      ${line("M237 265V280","#538175",1.5)}
      ${line("M413 273V280H456V289","#805e32",1.5)}
      ${diagramWords(237,308,"FAU 定位光纖",{align:"middle"})}
      ${diagramWords(456,308,"BFC 接合面",{align:"middle"})}
    `,344);
}

function engineeringScene(e){if(e==="optical")return opticalInterfaceDrawing();const a=e==="thermal",s={electrical:["ASIC SerDes","\u5C01\u88DD\u5167\u77ED\u901A\u9053","EIC \u9A45\u52D5"],thermal:["ASIC \u88F8\u6676","TIM \u8207\u6563\u71B1\u5668","\u6C23\u6D41\u5E36\u8D70\u5EE2\u71B1"],test:["\u6676\u5713\u7BE9\u9078","\u5149\u5F15\u64CE\u6E2C\u8A66","\u7CFB\u7D71\u9A57\u6536"]},[o,n,l]=s[e];return drawingFrame("guide-"+e,s[e].join("\u3001"),`
    ${box(36,58,607,133,{fill:"#efe7d4",edge:"#927f58",r:11})}
    ${block(51,99,165,56,o,"metal")}
    ${block(251,99,178,56,n,"gold")}
    ${block(467,99,158,56,l,"paper")}
    ${trace("M216 128 H251 M429 128 H467",a?"heat":"electrical")}
    ${e==="test"?[134,340,547].map(p=>line(`M${p} 96 V77 M${p-5} 82 l5 -5 5 5`,"#825c24",2)).join(""):""}
    ${a?[123,143,163].map(p=>line(`M${p} 94 V73 m-4 4 l4 -4 4 4`,"#ae5347",2)).join(""):""}
  `,230)}function tgvBuildUpDrawing(stage) {
  const dielectric = { fill: "#efe1c4", edge: "#ae9465", r: 3 };
  const microvias = "M317 52H335L331 79H322ZM368 209H377L382 236H364Z";
  return `<g class="tgv-abf-top">
      ${box(98,52,482,26,dielectric)}
      ${diagramWords(556,70,"ABF 增層",{minor:!0,align:"end"})}
    </g>
    <g class="tgv-abf-bottom">
      ${box(98,210,482,26,dielectric)}
      ${diagramWords(556,229,"ABF 增層",{minor:!0,align:"end"})}
    </g>
    ${stage === "rdl" ? `<g class="tgv-abf-drill" aria-hidden="true">
      <path d="${microvias}" fill="#fffaf1" stroke="#a87239" stroke-width="1.7"/>
      ${line("M326 39V60M373 249V227","#a87239",2.5,"4 3")}
    </g>` : ""}
    <g class="tgv-abf-metal">
      <path fill="${copperFill}" d="${microvias}M322 207H377V213H322Z"/>
      ${line("M220 52H326M373 236H512",copperFill,7)}
      ${dot(220,52,copperFill,6)}${dot(512,236,copperFill,6)}
      ${diagramWords(220,34,"上層 RDL",{minor:!0,align:"middle"})}
      ${diagramWords(512,260,"下層 RDL",{minor:!0,align:"middle"})}
    </g>`;
}

function tgvDrawing(stage) {
  const hasBuildUp = stage === "rdl" || stage === "verify";
  function variant(fill) {
    const core = viaCore(98,78,482,132,{kind:hasBuildUp || stage === "fill" ? fill : stage});
    const defectX = fill === "solid" ? 349 : 365;
    const annotations = {
      hole: `${line("M324 63 V46 H374 V63","#77572b",1.6)}${diagramWords(350,35,"孔徑 d",{minor:!0,align:"middle"})}
        ${line("M586 79 H609 V210 H586","#77572b",1.6)}${diagramWords(617,147,"H",{minor:!0})}
        ${diagramWords(115,247,"深寬比 H／d",{minor:!0})}`,
      seed: `${line("M367 118 L413 54 H529","#9b7840",1.6)}${diagramWords(529,44,"黏著／種子層",{minor:!0,align:"end"})}
        ${diagramWords(469,239,"檢查深孔覆蓋",{minor:!0})}`,
      fill: `${line("M350 168 L421 48 H551","#9b7840",1.6)}${diagramWords(551,39,fill === "solid" ? "實心填銅" : "孔壁鍍銅",{minor:!0,align:"end"})}
        ${diagramWords(435,243,"控制空洞和接縫",{minor:!0})}`,
      rdl: `<g class="tgv-abf-via-label">${line("M332 62L364 29H389","#9b7840",1.6)}${diagramWords(397,34,"增層微孔",{minor:!0})}</g>
        ${line("M363 144H411","#9b7840",1.6)}${diagramWords(419,149,"銅 TGV",{minor:!0})}`,
      verify: `${line("M375 94l13 8 -6 9 14 10 -5 9 17 8","#a23831",2.5)}
        ${line("M390 117 L436 104 H526","#a23831",1.6)}${diagramWords(526,128,"玻璃裂紋",{minor:!0,align:"end"})}
        ${line(`M${defectX} 156 L287 182 H222`,"#a23831",1.6)}${dot(defectX,156,"#552d22",fill === "solid" ? 6 : 3.5)}
        ${diagramWords(215,188,fill === "solid" ? "填孔空洞" : "鍍層缺陷",{minor:!0,align:"end"})}`,
    }[stage];
    return `<g class="tgv-via-core">${core}</g>${hasBuildUp ? tgvBuildUpDrawing(stage) : ""}${tgvProcessDrawing(stage,fill)}${diagramWords(161,137,"玻璃核心",{minor:!0})}${annotations}`;
  }
  const art = hasBuildUp || stage === "fill"
    ? ["solid", "lined"].map(fill => `<g class="tgv-variant" data-kind="${fill}">${variant(fill)}</g>`).join("")
    : variant(stage);
  const stageLabel = tgvStages.find(item => item.key === stage).label;
  const stackDescription = hasBuildUp ? "。玻璃核心上下各有一層 ABF，銅重佈線經增層微孔接到銅 TGV。" : "";
  return drawingFrame(`tgv-${stage}`, `TGV 剖面，${stageLabel}${stackDescription}`, art, 278);
}
function eboComparisonDrawing(e){const t=(a,s)=>{const o=a+190,n=119,l=s?61:28,p=s?"EBO \u64F4\u675F":"\u7269\u7406\u63A5\u89F8",u=s?80:9,M=s?"#78c8a8":"#b4a2bf",{power:E}=computeBeam(u,e),f=`<circle cx="${o}" cy="${n}" r="${l}" fill="url(#${s?"big":"small"}-spot)" stroke="${M}" stroke-width="2"/>`,C=e.dust?`<circle cx="${o}" cy="${n}" r="15" fill="#493e33" stroke="#bb8f44" stroke-width="2"/>`:e.offset?`<circle cx="${o+17}" cy="${n}" r="${l}" fill="none" stroke="#8c5a32" stroke-dasharray="5 4" stroke-width="2"/>`:"";return`${box(a,8,380,250,{fill:"#fffbf2",edge:"#d1bf99",r:11})}
      ${diagramWords(o,44,p,{align:"middle"})}${f}${C}
      ${diagramWords(o,208,`\u900F\u904E ${E.toFixed(1)}%`,{align:"middle"})}
      ${diagramWords(o,244,`\u6A21\u5834\u76F4\u5F91\u793A\u4F8B ${u} \xB5m`,{align:"middle",minor:!0})}`};return drawingFrame("ebo-use","\u6BD4\u8F03\u540C\u4E00\u6C61\u67D3\u6216\u5C0D\u4F4D\u689D\u4EF6\u4E0B\uFF0C\u64F4\u675F\u8207\u7269\u7406\u63A5\u89F8\u63A5\u982D\u7684\u76F8\u5C0D\u900F\u904E\u529F\u7387",`
    <defs>
      <radialGradient id="big-spot"><stop stop-color="#75c4a1"/><stop offset="100%" stop-color="#cce9d8"/></radialGradient>
      <radialGradient id="small-spot"><stop stop-color="#aa91b8"/><stop offset="100%" stop-color="#e6d8e9"/></radialGradient>
    </defs>
    ${t(10,!1)}${t(410,!0)}
    ${diagramWords(400,287,"\u6982\u5FF5\u5149\u6591\u8207\u6A21\u578B\u6578\u5B57 \xB7 \u5169\u5074\u689D\u4EF6\u76F8\u540C",{align:"middle",minor:!0})}`,300,800)}const packetLegs=[{d:"M175 480 H236 Q270 480 270 514 V548",kind:"electrical",focus:.44,camera:[[0,420,501,1180],[.55,246,480,635],[1,282,535,610]]},{d:"M270 548 V595 H537 Q559 595 559 573 V514 H590",kind:"electrical",focus:.56,camera:[[0,282,535,610],[.22,390,596,675],[.56,470,673,645],[.76,503,649,642],[1,547,550,635]]},{d:"M590 514 H690 Q726 514 726 548 H846",kind:"tx",switchAt:.73,focus:.64,camera:[[0,547,550,635],[.54,733,443,684],[1,813,515,655]]},{d:"M846 548 H1048 Q1070 548 1070 562 H1209",kind:"optical",focus:.6,camera:[[0,813,515,655],[.59,1025,642,684],[.8,1094,628,672],[1,1172,558,704]]},{d:"M1209 562 H1342 Q1365 562 1365 535 H1450",kind:"optical",focus:.67,camera:[[0,1172,558,704],[.65,1325,561,653],[1,1398,533,781]]},{d:"M1450 535 H1548 C1620 535 1618 486 1703 486 H1943 C2019 486 2022 535 2078 535 H2134",kind:"optical",focus:.55,camera:[[0,1398,533,781],[.32,1650,500,1260],[.55,1812,650,710],[.73,1876,619,860],[1,2105,511,833]]},{d:"M2134 535 H2252 Q2287 535 2287 557 H2405 Q2434 557 2434 523 H2517",kind:"rx",switchAt:.7,focus:.6,camera:[[0,2105,511,833],[.61,2311,524,720],[1,2503,548,681]]},{d:"M2517 523 H2570 V592 H2742 V531 H2875",kind:"electrical",focus:.58,camera:[[0,2503,548,681],[.54,2727,533,705],[.81,2740,520,1110],[1,1850,506,2220]]}],sceneColors={electrical:"#716083",optical:"#0d805d",tx:"url(#journey-tx-color)",rx:"url(#journey-rx-color)"},flowFocus={1:"tgv",3:"glass",5:"ebo"},focusLabels={tgv:[1,400,700,132,"TGV \u5256\u9762"],glass:[3,947,681,151,"\u73BB\u7483\u8026\u5408"],ebo:[5,1704,699,153,"EBO \u63A5\u9EDE"]};
const flowDetailBounds = {
  tgv: [358, 690, 281, 154],
  glass: [913, 671, 332, 157],
  ebo: [1674, 689, 361, 152],
};
function moduleShell(e,t,a,s,o,n){return`${box(e,t,a,s,{fill:"#f4ebd8",edge:"#ab946b",r:19})}
    ${box(e+10,t+10,a-20,52,{fill:"#312d27",edge:"#312d27",r:10})}
    ${diagramWords(e+29,t+43,o,{light:!0})}
    ${diagramWords(e+a-28,t+42,n,{light:!0,minor:!0,align:"end"})}`}function tray(e,t,a,s,align="start"){return`${box(e,t,a,32,{fill:"#c9b585",edge:"#8d7348",r:2})}
    ${diagramWords(align==="end"?e+a-16:e+16,t+22,s,{minor:!0,align})}`}function detailTag(e){const[t,a,s,o,n]=focusLabels[e];return`<g class="flow-hotspot" data-jump="${t}" data-focus="${e}" role="button" tabindex="0" aria-label="\u505C\u5728${n}">
    <rect x="${a}" y="${s}" rx="18" width="${o}" height="33"/>
    <circle cx="${a+15}" cy="${s+16.5}" r="4"/>
    <text x="${a+28}" y="${s+22}" class="svg-small">${n}</text>
  </g>`}function packetWorld(){return`<svg id="packetWorld" class="journey-svg flow-world" viewBox="-170 145 1180 710" aria-labelledby="flow-world-title flow-world-desc">
    <title id="flow-world-title">\u5F9E Bailly ASIC \u901A\u5F80\u53E6\u4E00\u5EA7\u6A5F\u6AC3\u7684\u9023\u7E8C\u5256\u9762</title>
    <desc id="flow-world-desc">\u7D2B\u8272\u6A19\u8A18\u662F\u96FB\u8A0A\u865F\uFF0C\u7DA0\u8272\u662F\u540C\u4E00\u7B46\u8CC7\u6599\u8F49\u63DB\u5F8C\u7684\u5149\u8A0A\u865F\u3002\u865B\u7DDA\u5256\u9762\u53EF\u9EDE\u9078\uFF0C\u4EE3\u8868\u73BB\u7483 TGV\u3001\u8026\u5408\u6216 EBO \u61C9\u7528\u793A\u610F\u3002</desc>
    <defs>
      <pattern id="world-grid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#aa96723d" stroke-width="1"/></pattern>
      <linearGradient id="journey-tx-color" gradientUnits="userSpaceOnUse" x1="590" x2="846" y1="0" y2="0"><stop offset="70%" stop-color="#716083"/><stop offset="73%" stop-color="#0d805d"/></linearGradient>
      <linearGradient id="journey-rx-color" gradientUnits="userSpaceOnUse" x1="2134" x2="2517" y1="0" y2="0"><stop offset="68%" stop-color="#0d805d"/><stop offset="72%" stop-color="#716083"/></linearGradient>
    </defs>
    <g class="flow-grid"><rect x="-900" y="-650" width="5000" height="2300" fill="#f7f1e4"/><rect x="-900" y="-650" width="5000" height="2300" fill="url(#world-grid)"/></g>
    ${moduleShell(37,234,1411,430,"\u6A5F\u6AC3 A","Broadcom Bailly \xB7 4RU \xB7 51.2 Tb/s")}
    ${moduleShell(2117,246,903,423,"\u6A5F\u6AC3 B","\u76F8\u5BB9 400G FR4 \u63A5\u6536\u7AEF")}
    ${tray(62,615,1363,"\u4EA4\u63DB\u5668\u4E3B\u677F")} ${tray(2135,621,857,"\u6A5F\u6AC3 B \xB7 \u63A5\u6536\u7AEF\u4E3B\u677F")}
    ${tray(102,579,1120,"\u5C01\u88DD\u57FA\u677F \xB7 RDL\uFF0F\u77ED\u96FB\u4E92\u9023","end")} ${tray(2465,577,461,"\u63A5\u6536\u7AEF\u5C01\u88DD\u4E92\u9023","end")}
    ${[113,154,196,237,298,338,380,422,475,516,567,615,669,725,788,844,900,955,1011,1070,1125,1188].map(e=>dot(e,613,"#ab6d46",3.6)).join("")}
    ${block(109,403,250,144,"Tomahawk 5","metal","\u4EA4\u63DB ASIC",431)}
    ${box(102,377,267,21,{fill:"#b7aa91",edge:"#a38c69",r:3})}
    ${diagramWords(234,392,"\u5747\u71B1\u84CB",{minor:!0,align:"middle"})}
    <rect x="534" y="424" width="471" height="151" rx="12" fill="none" stroke="#a89065" stroke-dasharray="6 5" stroke-width="1.6"/>
    ${diagramWords(549,414,"光引擎 OE · 發射端",{minor:!0})}
    ${block(550,439,151,101,"EIC","gold","電驅動",470)}
    ${box(713,446,280,125,{fill:"#deebe1",edge:"#659584",r:9})}
    ${diagramWords(839,477,"PIC \xB7 \u77FD\u5149\u5B50")}
    ${box(770,515,63,42,{fill:"#b3d4c2",edge:"#5c916e",r:5})}
    ${diagramWords(733,504,"\u8ABF\u8B8A\u5668",{minor:!0})}
    ${block(797,303,164,75,"\u5916\u7F6E\u96F7\u5C04","gold","PLS\uFF0FRLM",333)}
    ${trace("M875 378 V406 H817 Q801 406 801 430 V515","laser",!0)}
    ${diagramWords(891,437,"\u672A\u8ABF\u8B8A\u4F9B\u5149",{minor:!0})}
    ${box(853,488,135,71,{fill:"#afcfbd",edge:"#679786",r:4})}
    ${diagramWords(919,508,"FR4 合波",{minor:!0,align:"middle"})}
    <g class="fr4-inputs" aria-hidden="true">
      ${[0,1,2,3].map((index)=>line(`M866 ${523+index*6} H${896+index*5} L${926+index*4} 548`,["#496986","#66894e","#a4673c","#825c88"][index],1.9)).join("")}
    </g>
    ${block(1021,462,143,118,"BFC","paper","引擎側接頭",493)}
    ${block(1290,462,115,94,"雙工 LC","gold","光纖接頭",492)}
    ${line("M1366 584 H1424 V576 H1471",slatePlate,2.9)}
    ${diagramWords(1381,602,"RX \u6536\u5149",{minor:!0})}
    ${box(1473,458,642,105,{fill:"#e2ece0",edge:"#8db19a",r:15})}
    ${diagramWords(1788,450,"\u8DE8\u6A5F\u6AC3 \xB7 \u55AE\u6A21\u5149\u7E96",{align:"middle"})}
    ${block(2128,466,76,103,"LC","gold","光纖接頭",488)}
    ${block(2238,466,125,104,"\u89E3\u6CE2","green","\u56DB\u6CE2\u9577",494)}
    ${block(2374,448,123,132,"\u5149\u5075\u6E2C","green","\u5149\u8F49\u6210\u96FB\u6D41",477)}
    ${block(2499,448,91,116,"接收電路","gold","TIA → ADC",477)}
    <rect x="2504" y="570" width="63" height="28" rx="5" fill="#eee6f0" stroke="#8b7697" stroke-dasharray="4 3"/>
    ${line("M2536 565V570","#8b7697",1.2,"3 3")}
    ${diagramWords(2536,589,"DSP",{minor:!0,align:"middle"})}
    ${block(2716,442,239,134,"\u5C0D\u7AEF\u4EA4\u63DB ASIC","metal","\u6A5F\u6AC3 B",480)}
    ${line("M432 621 V690 M1060 584 V674 M1788 507 V693","#987b40",2,"6 7")}
    ${optionFrame(...flowDetailBounds.tgv,"")}
    ${viaCore(397,748,201,68)}
    ${line("M419 744 H475 V750 M526 814 V822 H580",copperFill,4)}
    ${diagramWords(423,836,"\u91D1\u5C6C\u901A\u5B54\u4E0A\u4E0B\u5C0E\u96FB",{minor:!0})}
    ${optionFrame(...flowDetailBounds.glass,"")}
    ${box(938,731,280,57,{fill:blueGlass,edge:"#659584",r:4})}
    ${[983,1031,1079].map(e=>line(`M${e-14} 743 l14 22 14 -22`,plateInk,2)+dot(e,750,greenPlate,6)).join("")}
    ${diagramWords(1110,750,"FAU",{minor:!0})}${diagramWords(1110,772,"V 溝定位",{minor:!0})}
    ${diagramWords(944,809,"\u5149\u7E96\u3001\u5FAE\u900F\u93E1\u8207\u5149\u6CE2\u5C0E\u53EF\u5206\u958B\u8A2D\u8A08",{minor:!0})}
    ${optionFrame(...flowDetailBounds.ebo,"")}
    ${box(1705,776,81,12,{fill:blueGlass,edge:"#659584",r:4})}
    ${box(1922,776,80,12,{fill:blueGlass,edge:"#659584",r:4})}
    <path d="M1805 751 Q1823 782 1805 813 Q1787 782 1805 751Z M1904 751 Q1922 782 1904 813 Q1886 782 1904 751Z" fill="#b8d9c8" stroke="#16866b" stroke-width="1.6"/>
    <path d="M1781 782 L1805 758 H1904 L1928 782 L1904 806 H1805Z" fill="#b1dbbb88" stroke="#16866b" stroke-width="1.3"/>
    ${wire("M1741 782 H1970","data",!0)}
    ${diagramWords(1853,828,"\u64F4\u675F\u8DE8\u904E\u9593\u9699\uFF0C\u518D\u805A\u7126\u9032\u7E96\u82AF",{minor:!0,align:"middle"})}
    <g id="packetTrack">${packetLegs.map((e,t)=>`
      <path class="route-base" d="${e.d}" stroke="${sceneColors[e.kind]}"/>
      <path class="route-travelled" data-leg="${t}" d="${e.d}" pathLength="1" stroke="${sceneColors[e.kind]}" stroke-dasharray="1 1" stroke-dashoffset="1"/>`).join("")}</g>
    ${Object.keys(focusLabels).map(detailTag).join("")}
  </svg>`}function cameraAt(e,t){const a=e.camera,s=a.findIndex(u=>t<=u[0]);if(s<=0)return a[s===0?0:a.length-1].slice(1);const o=a[s-1],n=a[s],l=(t-o[0])/(n[0]-o[0]),p=l*l*(3-2*l);return o.slice(1).map((u,M)=>mix(u,n[M+1],p))}const tour=byId("packetTour"),tourSteps=byId("tourSteps"),tourArtwork=byId("tourArtwork"),tourExplanation=byId("tourExplanation"),tourToggle=byId("tourToggle"),tourPrevious=byId("tourPrevious"),tourNext=byId("tourNext"),tourProgress=byId("tourProgress"),tourLength=journeySteps.reduce((e,t)=>e+t.duration,0),tourSeconds=Math.ceil(tourLength/1e3),tourOffsets=journeySteps.map((e,t)=>journeySteps.slice(0,t).reduce((a,s)=>a+s.duration,0)),player={index:0,time:0,wantsPlay:!1,playing:!1,inView:!1,autoSeen:!1,previousTime:0,frame:0};tourArtwork.insertAdjacentHTML("afterbegin",packetWorld());const flowSvg=byId("packetWorld"),packet=byId("dataMarker"),signalState=byId("signalState"),segments=[...flowSvg.querySelectorAll(".route-travelled")],segmentLengths=segments.map(e=>e.getTotalLength()),legBounds=segments.map(e=>e.getBBox()),flowHotspots=[...flowSvg.querySelectorAll(".flow-hotspot")];byId("tourRefs").innerHTML=referenceLinks([19,35,38,39]),tourProgress.max=tourSeconds,tourSteps.innerHTML=journeySteps.map((e,t)=>`<button type="button" data-step="${t}"><span>${String(t+1).padStart(2,"0")}</span>${e.label}</button>`).join("");function updateTourToggle(){tourToggle.setAttribute("aria-pressed",String(player.wantsPlay));const e=player.time===tourLength;tourToggle.textContent=player.wantsPlay?"\u66AB\u505C\u5C0E\u89BD":e?"\u5F9E\u982D\u64AD\u653E":player.time>0?"\u7E7C\u7E8C\u5C0E\u89BD":"\u64AD\u653E\u5C0E\u89BD",tour.classList.toggle("tour-playing",player.playing)}function showJourneyStep(e){player.index=e;const t=journeySteps[e];byId("tourPosition").innerHTML=`<span>\u7B2C ${e+1} \u7AD9\uFF0F\u5171 ${journeySteps.length} \u7AD9</span><strong>${t.kind}</strong>`,tourExplanation.innerHTML=`<div><p class="tour-kicker">${t.kind}</p><h3>${t.title}</h3><p>${t.body}</p></div>
    <dl class="tour-takeaways">${t.tags.map(([a,s])=>`<div><dt>${a}</dt><dd>${s}</dd></div>`).join("")}</dl>
    <p class="tour-detail">${t.detail} ${referenceLinks(t.refs)}</p>
    ${t.link?`<a class="study-link" href="${t.link[1]}">${t.link[0]}</a>`:""}`;for(const a of tourSteps.children)Number(a.dataset.step)===e?a.setAttribute("aria-current","step"):a.removeAttribute("aria-current");tourPrevious.disabled=e===0,tourNext.disabled=e===journeySteps.length-1;for(const a of flowHotspots)a.classList.toggle("in-focus",a.dataset.focus===flowFocus[e])}
const mobileTour = matchMedia("(max-width: 740px), (hover: none) and (pointer: coarse)");
const mobileFrameInterval = 1000 / 30;

let lastTourPaint = 0;
let artworkWidth = 1;
let artworkHeight = 1;
let mobileCamera = null;
let routeStep = -1;

function resizeTourArtwork() {
  artworkWidth = Math.max(1, tourArtwork.clientWidth);
  artworkHeight = Math.max(1, tourArtwork.clientHeight);
  mobileCamera = null;
  routeStep = -1;
  renderFlow();
}

function getMobileCamera(step) {
  if (mobileCamera?.step === step) return mobileCamera;

  const leg = packetLegs[step];
  const [centerX, centerY, baseWidth] = cameraAt(leg, leg.focus);
  const bounds = legBounds[step];
  let halfWidth = Math.max(centerX - bounds.x, bounds.x + bounds.width - centerX);
  let halfHeight = Math.max(centerY - bounds.y, bounds.y + bounds.height - centerY);
  const detail = flowDetailBounds[flowFocus[step]];
  if (detail) {
    const [x, y, width, height] = detail;
    halfWidth = Math.max(halfWidth, centerX - x, x + width - centerX);
    halfHeight = Math.max(halfHeight, centerY - y, y + height - centerY);
  }
  const padding = 30;
  const width = Math.max(baseWidth, 2 * (halfWidth + padding),
    2 * (halfHeight + padding) * artworkWidth / artworkHeight);
  mobileCamera = { step, centerX, centerY, width };
  return mobileCamera;
}

function renderFlow() {
  const step = player.index;
  const leg = packetLegs[step];
  const elapsed = player.time - tourOffsets[step];
  const progress = reduced ? leg.focus : clamp(elapsed / journeySteps[step].duration, 0, 1);
  const point = segments[step].getPointAtLength(segmentLengths[step] * progress);
  const mobile = mobileTour.matches;
  const cameraChanged = !mobile || mobileCamera?.step !== step;
  const { centerX, centerY, width } = mobile ? getMobileCamera(step) : getDesktopCamera(leg, progress);
  const scale = artworkWidth / width;
  const height = artworkHeight / scale;
  const left = centerX - width / 2;
  const top = centerY - height / 2;

  if (cameraChanged) {
    flowSvg.setAttribute("viewBox", `${left} ${top} ${width} ${height}`);
    for (const hotspot of flowHotspots) {
      const [, x, y, labelWidth] = focusLabels[hotspot.dataset.focus];
      const labelX = x + labelWidth / 2;
      const labelY = y + 16;
      const visible = labelX > left && labelX < left + width &&
        labelY > top && labelY < top + height;
      const tabIndex = visible ? "0" : "-1";
      if (hotspot.getAttribute("tabindex") !== tabIndex) {
        hotspot.setAttribute("tabindex", tabIndex);
      }
    }
  }

  const optical = leg.kind === "optical" ||
    (leg.kind === "tx" && progress >= leg.switchAt) ||
    (leg.kind === "rx" && progress < leg.switchAt);
  const signal = optical ? "資料光" : "電訊號";
  if (signalState.textContent !== signal) {
    signalState.textContent = signal;
    signalState.parentElement.classList.toggle("signal-optical", optical);
    packet.classList.toggle("packet-optical", optical);
  }
  packet.style.transform = `translate3d(${(point.x - left) * scale}px, ${(point.y - top) * scale}px, 0) translate(-50%, -50%)`;

  if (!mobile || routeStep !== step) {
    segments.forEach((segment, index) => {
      const offset = String(index < step ? 0 : index > step ? 1 : mobile ? 0 : 1 - progress);
      if (segment.getAttribute("stroke-dashoffset") !== offset) {
        segment.setAttribute("stroke-dashoffset", offset);
      }
    });
    routeStep = step;
  }

  const position = player.time / tourLength;
  const seconds = String(Math.round(position * tourSeconds));
  const timeLabel = `${seconds} 秒／共 ${tourSeconds} 秒`;
  if (!mobile || tourProgress.getAttribute("aria-valuetext") !== timeLabel) {
    tourProgress.style.setProperty("--tour-position", `${position * 100}%`);
  }
  if (tourProgress.value !== seconds) {
    tourProgress.value = seconds;
  }
  if (tourProgress.getAttribute("aria-valuetext") !== timeLabel) {
    tourProgress.setAttribute("aria-valuetext", timeLabel);
  }
}

function getDesktopCamera(leg, progress) {
  const [centerX, centerY, width] = cameraAt(leg, progress);
  return { centerX, centerY, width };
}

function syncPlayback() {
  const shouldPlay = player.wantsPlay && player.inView && !document.hidden;
  if (shouldPlay !== player.playing) {
    player.playing = shouldPlay;
    if (shouldPlay) {
      player.previousTime = performance.now();
      lastTourPaint = player.previousTime;
      player.frame = requestAnimationFrame(playFrame);
    } else {
      cancelAnimationFrame(player.frame);
    }
  }
  updateTourToggle();
}

function seekTour(time) {
  player.autoSeen = true;
  player.wantsPlay = false;
  player.time = clamp(time, 0, tourLength);
  const step = tourOffsets.findIndex((_, index) =>
    player.time < (tourOffsets[index + 1] ?? Infinity));
  if (step !== player.index) {
    showJourneyStep(step);
  }
  syncPlayback();
  renderFlow();
}

function selectJourneyStep(step, useFocus = true) {
  const index = clamp(step, 0, journeySteps.length - 1);
  const focusOffset = useFocus ? journeySteps[index].duration * packetLegs[index].focus : 0;
  seekTour(tourOffsets[index] + focusOffset);
}

function playFrame(now) {
  if (!player.playing) return;

  const elapsed = clamp(now - player.previousTime, 0, 250);
  player.time = Math.min(tourLength, player.time + elapsed);
  player.previousTime = now;

  const stepChanged = player.time >= tourOffsets[player.index + 1];
  if (stepChanged) {
    showJourneyStep(player.index + 1);
  }

  if (player.time === tourLength) {
    player.wantsPlay = false;
    renderFlow();
    syncPlayback();
    return;
  }

  if (stepChanged || !mobileTour.matches || now - lastTourPaint >= mobileFrameInterval - 1) {
    renderFlow();
    lastTourPaint = now;
  }
  player.frame = requestAnimationFrame(playFrame);
}
tourToggle.addEventListener("click",()=>{player.autoSeen=!0,player.time===tourLength&&selectJourneyStep(0,!1),player.wantsPlay=!player.wantsPlay,syncPlayback()}),byId("tourRestart").addEventListener("click",()=>selectJourneyStep(0,!1)),tourProgress.addEventListener("input",()=>seekTour(Number(tourProgress.value)/tourSeconds*tourLength)),tourPrevious.addEventListener("click",()=>selectJourneyStep(player.index-1)),tourNext.addEventListener("click",()=>selectJourneyStep(player.index+1)),tourSteps.addEventListener("click",e=>{const t=e.target.closest("button[data-step]");t&&selectJourneyStep(Number(t.dataset.step))}),tourSteps.addEventListener("keydown",e=>{const t={ArrowLeft:-1,ArrowRight:1,Home:-journeySteps.length,End:journeySteps.length};t[e.key]!==void 0&&(e.preventDefault(),selectJourneyStep(player.index+t[e.key]),tourSteps.children[player.index].focus())}),flowSvg.addEventListener("click",e=>{const t=e.target.closest(".flow-hotspot");t&&selectJourneyStep(Number(t.dataset.jump))}),flowSvg.addEventListener("keydown",e=>{!["Enter"," "].includes(e.key)||!e.target.matches(".flow-hotspot")||(e.preventDefault(),selectJourneyStep(Number(e.target.dataset.jump)))});const tourVisibility=new IntersectionObserver(([e])=>{player.inView=e.isIntersecting&&e.intersectionRatio>=.2,player.inView&&!player.autoSeen&&(player.autoSeen=!0,player.wantsPlay=!reduced),syncPlayback()},{threshold:.2});tourVisibility.observe(tourArtwork),document.addEventListener("visibilitychange",syncPlayback),new ResizeObserver(resizeTourArtwork).observe(tourArtwork),mobileTour.addEventListener("change",resizeTourArtwork),showJourneyStep(0),resizeTourArtwork();function factsMarkup(e){return`<dl class="schematic-facts">${e.map(([t,a])=>`<div><dt>${t}</dt><dd>${a}</dd></div>`).join("")}</dl>`}function makeSchematic(e,t,a,s){const o=byId(e);o.innerHTML=`<div class="schematic-options" role="group" aria-label="${s}"></div><div class="schematic-view"></div>`;const n=o.firstElementChild,l=o.lastElementChild;n.innerHTML=t.map(u=>`<button type="button" data-view="${u.key}">${u.label}${u.zh?` <small>${u.zh}</small>`:""}</button>`).join("");const p=u=>{const M=t.find(E=>E.key===u);M&&(setPressed(n,"view",u),l.innerHTML=a(M))};return n.addEventListener("click",u=>{const M=u.target.closest("button[data-view]");M&&p(M.dataset.view)}),p(t[0].key),p}const showEngineering = makeSchematic("cpoEngineering",engineeringViews,e=>`
  <div class="schematic-art">${engineeringScene(e.key)}</div>
  <div class="schematic-copy"><h4>${e.heading}</h4>${factsMarkup(e.facts)}<p class="schematic-refs">\u6280\u8853\u4F86\u6E90 ${referenceLinks(e.refs)}</p></div>`,"選擇 CPO 工程視角");
function openOpticalEngineeringView() {
  if (location.hash === "#cpoEngineering") showEngineering("optical");
}
window.addEventListener("hashchange", openOpticalEngineeringView);
openOpticalEngineeringView();
makeSchematic("scaleAtlas",scaleLevels,e=>`
  ${scaleLinkDrawing(e)}
  <div class="schematic-copy scale-copy"><h4>${e.title}</h4>
    ${factsMarkup([["\u9023\u63A5\u7BC4\u570D",e.scope],["\u5E38\u898B\u4E92\u9023",e.media],["\u9996\u8981\u9650\u5236",e.driver]])}
    <p>${e.design}</p>
    <div class="scale-detail">${factsMarkup([["鏈路範例",e.path],["光從哪裡開始",e.optical],["怎麼驗收",e.validate]])}</div>
    <p class="schematic-refs">技術來源 ${referenceLinks(e.refs)}</p>
  </div>`,"\u9078\u64C7\u64F4\u5C55\u5C64\u7D1A");
let viaFill = "solid";

function tgvDescription(stage, current) {
  const example = stage.key === "hole"
    ? '<p class="tgv-example"><strong>深寬比示例</strong>　玻璃厚 250 µm ÷ 孔徑 50 µm ＝ 5:1。沙漏孔須註明使用開口還是最窄處。</p>'
    : "";
  return `<div ${stage.key === current ? "" : "inert"}>
    <h4>${stage.headline}</h4><p>${stage.body}</p>
    <div class="tgv-measure"><strong>看這些量測值</strong><span>${stage.measure}</span></div>${example}
    <p class="schematic-refs">技術來源 ${referenceLinks(stage.refs)}</p>
  </div>`;
}

function tgvMarkup(stage) {
  const canSelect = ["fill", "rdl", "verify"].includes(stage.key);
  return `<div class="tgv-visual" data-stage="${stage.key}" data-fill="${viaFill}">
    <div class="schematic-art">${tgvDrawing(stage.key)}</div>
    <div class="tgv-fill" role="group" aria-label="選擇銅通孔構型" ${canSelect ? "" : "inert"}>
      <button type="button" data-fill="solid" aria-pressed="${viaFill === "solid"}">實心填銅</button>
      <button type="button" data-fill="lined" aria-pressed="${viaFill === "lined"}">孔壁鍍銅</button>
    </div>
  </div>
  <div class="schematic-copy" aria-live="polite">
    ${tgvStages.map(item => tgvDescription(item, stage.key)).join("")}
  </div>`;
}

const showTgv = makeSchematic("tgvLab", tgvStages, tgvMarkup, "選擇玻璃通孔製程");
byId("tgvLab").insertAdjacentHTML("beforeend", `<details class="tgv-fill-comparison">
  <summary>實心填銅與孔壁鍍銅怎麼選？</summary>
  <div class="explanation">
    ${factsMarkup([
      ["實心填銅","銅填滿整個截面。相同孔徑、深度及材料下，導電截面較大，直流電阻通常較低。要控制填孔空洞、接縫與熱循環後的銅凸出。"],
      ["孔壁鍍銅","只沿孔壁形成連續銅層，中間可留空或依後續堆疊填入介電材料。通常用銅較少，需確認最薄處仍連續，且壁厚符合電性和可靠度要求。"],
      ["業界怎麼選","較低電阻或較大電流的電源、接地通孔，常優先評估實心填銅。若孔壁已能滿足電性與可靠度，可評估壁鍍以減少銅量和電鍍時間。高速資料還要看阻抗、回流路徑與高頻損耗。"]
    ])}
    <p>技術來源 ${referenceLinks(tgvStages.find(stage => stage.key === "fill").refs)}</p>
  </div>
</details>`);
makeSchematic("eboWhy",eboCases,e=>`
  <div class="schematic-art reference-art">${eboComparisonDrawing(e)}</div>
  <div class="schematic-copy" aria-live="polite"><h4>${e.title}</h4><p>${e.body} ${referenceLinks(e.refs)}</p>
    <p class="schematic-refs">\u900F\u904E\u7387\u70BA\u9019\u7D44\u7070\u5875\u8207\u5C0D\u4F4D\u689D\u4EF6\u7684\u7C21\u5316\u6A21\u578B\uFF0C\u4E0D\u542B\u63A5\u982D\u57FA\u790E\u63D2\u640D\u3002</p>
    <a class="study-link ebo-apply" href="#ebo-bench" data-case="${e.key}">\u628A\u9019\u7D44\u689D\u4EF6\u5E36\u5230\u5BE6\u9A57</a>
  </div>`,"\u6BD4\u8F03\u63A1\u7528 EBO \u7684\u60C5\u5883");
byId("eboWhy").addEventListener("click", event => {
  const button = event.target.closest("[data-case]");
  if (!button) return;
  const scenario = eboCases.find(item => item.key === button.dataset.case);
  for (const name of ["dust", "offset", "tilt"]) sliders[name].value = scenario[name];
  sliders.mfd.value = 80;
  setPressed(presetGroup, "preset", "");
  updateBench();
});
byId("eboAdoption").innerHTML=eboCompanies.map(([e,t,a,s])=>`
  <article class="adoption-case"><span class="player-status">${t}</span><h4>${e}</h4><p>${a} ${referenceLinks(s)}</p></article>`).join("")+`<p class="adoption-note">\u7522\u696D\u5354\u8B70\u65B9\u9762\uFF0CMeta\u3001Oracle\u3001NVIDIA \u7B49\u5217\u540D EBO MSA\u3002這項協議推動不同供應商的擴束接頭互通。 ${referenceLinks([7,53])}</p>`;
{
  const flowObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle("in-motion", entry.intersectionRatio >= .25);
  }, {threshold:.25});
  document.querySelectorAll(".engineering-diagram,.arch-diagram,.schematic-panel").forEach(el => flowObserver.observe(el));
}

function scaleLinkDrawing(level) {
  if (level.key === "in") {
    return `<figure class="signal-demo scale-link-demo">
      <svg class="signal-demo-art" viewBox="0 -8 480 180" role="img" aria-labelledby="scale-in-title">
        <title id="scale-in-title">同一封裝內，運算晶粒透過矽中介層的短距電互連存取 HBM 堆疊</title>
        <rect class="scale-link-boundary" x="16" y="28" width="448" height="133" rx="10"/>
        <text x="240" y="20" text-anchor="middle">單一封裝</text>
        <rect class="demo-device" x="72" y="63" width="126" height="40" rx="4"/>
        <text class="demo-secondary" x="135" y="88" text-anchor="middle">運算晶粒</text>
        <text class="demo-secondary" x="352" y="51" text-anchor="middle">HBM 堆疊</text>
        <g class="demo-photonic">
          <rect x="299" y="58" width="106" height="45" rx="3"/>
          <path class="optics-trace-detail" d="M301 69h102m-102 11h102m-102 11h102"/>
        </g>
        <rect x="56" y="111" width="368" height="32" rx="4" fill="#cdd9d7" stroke="#738b85"/>
        <path class="demo-copper" d="M100 103h8v8h-8zm34 0h8v8h-8zm34 0h8v8h-8zm146 0h8v8h-8zm34 0h8v8h-8zm34 0h8v8h-8z"/>
        <g class="demo-electric"><path data-signal-route data-pulses="2" d="M172 103v14h146v-14"/></g>
        <text class="demo-secondary" x="240" y="137" text-anchor="middle">矽中介層</text>
      </svg>
      <figcaption class="signal-demo-caption">運算晶粒和 HBM 透過微凸塊接上矽中介層，資料由中介層的短距電線在兩者間傳輸。</figcaption>
    </figure>`;
  }
  const topology = {
    up: { group: "同一加速器域・單櫃示例", labels: ["GPU A", "櫃內交換器", "GPU B"], type: "electric", summary: "櫃內 GPU 做集合通訊。互連仍服務同一運算域時，跨櫃也可屬 Scale-Up。" },
    out: { group: "同一資料中心・不同機櫃", labels: ["機櫃 A", "葉脊網路", "機櫃 B"], type: "optical", summary: "伺服器流量經叢集交換網路跨櫃。圖示的光段可採 FR4 等單模光鏈路。" },
    across: { group: "不同園區或資料中心", labels: ["資料中心 A", "DCI 光網路", "資料中心 B"], type: "optical", summary: "站點間的光纖承載彙整後的流量，較長路段可採相干光與 DWDM。" },
    above: { group: "地面站與低軌衛星", labels: ["地面站", "衛星 A", "衛星 B"], type: "optical", summary: "虛線為示意射頻上行，綠線為兩顆衛星之間的自由空間光鏈路。" },
  }[level.key];
  const outer = level.key === "up";
  const above = level.key === "above";
  const positions = [85, 240, 395];
  const nodeY = index => above && index === 0 ? 95 : 53;
  return `<figure class="signal-demo scale-link-demo">
    <svg class="signal-demo-art" viewBox="0 0 480 172" role="img" aria-label="${level.label}：${topology.group}，${topology.labels.join("到")}">
      ${outer ? '<rect class="scale-link-boundary" x="16" y="34" width="448" height="114" rx="10"/>' : ""}
      <text x="240" y="25" text-anchor="middle">${topology.group}</text>
      ${topology.labels.map((name, index) => `<rect class="demo-device" x="${positions[index] - 62}" y="${nodeY(index)}" width="124" height="43" rx="8"/>
        <text class="demo-secondary" x="${positions[index]}" y="${nodeY(index) + 27}" text-anchor="middle">${name}</text>`).join("")}
      ${above ? `<g class="demo-electric scale-rf"><path data-signal-route data-travel="1500" data-pulses="1" d="M147 118Q180 115 178 76"/></g>
        <g class="demo-optical"><path data-signal-route data-delay="1500" data-travel="1300" data-pulses="1" d="M302 76H333"/></g>
        <text class="demo-secondary" x="203" y="135" text-anchor="middle">射頻上行</text>
        <text class="demo-secondary" x="350" y="135" text-anchor="middle">星間雷射</text>`
        : `<path class="placement-guide" d="M85 96V117M240 96V117M395 96V117"/>
        <g class="demo-${topology.type}"><path data-signal-route data-pulses="2" d="M85 117H395"/></g>`}
    </svg>
    <figcaption class="signal-demo-caption">
      <span>${topology.summary}</span>
    </figcaption>
  </figure>`;
}

function tgvProcessDrawing(stage, fill) {
  const viaOpening = "M323.64 78H373.64L363.64 144L373.64 210H323.64L333.64 144Z";
  const viaWalls = "M324 78L334 144L324 210M374 78L364 144L374 210";
  const scenes = {
    hole: `<path class="tgv-etch-mask" d="${viaOpening}"/>
      <path class="tgv-laser" pathLength="1" d="M349 64V210"/>`,
    seed: `<path class="tgv-wall-coating" pathLength="1" d="${viaWalls}"/>`,
    fill: fill === "solid"
      ? `<path class="tgv-fill-mask" d="${viaOpening}"/>
        <path class="tgv-sweep tgv-plate-glint" d="M349 83V205"/>`
      : `<path class="tgv-sweep tgv-plate-glint" d="${viaWalls}"/>`,
    rdl: `<path class="tgv-sweep tgv-current" d="${fill === "solid"
      ? "M220 52H326V78L349 95V190L373 210V236H512"
      : "M220 52H326V78L334 144L326 210H373V236H512"}"/>`,
    verify: '<path class="tgv-scan" d="M300 104H398"/>',
  };
  return `<g class="tgv-stage-effect" aria-hidden="true">${scenes[stage]}</g>`;
}

{
  const demos = new Map();
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const demo = demos.get(entry.target);
      if (!demo) continue;
      demo.visible = entry.intersectionRatio >= .28;
      demo.sync();
    }
  }, { threshold: .28 });

  function mount(svg) {
    const carrier = svg.querySelector(".demo-removable");
    let routes;
    let duration;
    let elapsed = 0;
    let previousTime = 0;
    let lastPaint = 0;
    let frame;
    const demo = { visible: false, sync, pause };

    function prepareRoutes() {
      if (routes) return;
      routes = [...svg.querySelectorAll("[data-signal-route]")].map(path => {
        const color = getComputedStyle(path).stroke;
        const count = Number(path.dataset.pulses ?? 2);
        const markers = Array.from({ length: count }, () => {
          const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          marker.setAttribute("class", "demo-pulse");
          marker.setAttribute("r", svg.dataset.pulseRadius ?? "5");
          marker.setAttribute("fill", color);
          marker.setAttribute("visibility", "hidden");
          marker.setAttribute("aria-hidden", "true");
          svg.append(marker);
          return marker;
        });
        return {
          path, markers, length: path.getTotalLength(),
          travel: Number(path.dataset.travel ?? 3000),
          delay: Number(path.dataset.delay ?? 0),
        };
      });
      duration = Math.max(carrier ? 3400 : 0, ...routes.map(route =>
        route.delay + route.travel + (route.markers.length - 1) * 430));
    }

    function paint() {
      if (carrier) {
        const removal = clamp((elapsed - 700) / 1450, 0, 1);
        carrier.setAttribute("transform", `translate(0 ${removal * 45})`);
        carrier.style.opacity = String(1 - removal);
      }
      for (const { path, markers, length, travel, delay } of routes) {
        markers.forEach((marker, index) => {
          const progress = (elapsed - delay - index * 430) / travel;
          const visible = progress >= 0 && progress < 1;
          marker.setAttribute("visibility", visible ? "visible" : "hidden");
          if (visible) {
            const { x, y } = path.getPointAtLength(progress * length);
            marker.setAttribute("transform", `translate(${x} ${y})`);
          }
        });
      }
    }

    function tick(now) {
      elapsed = (elapsed + Math.max(0, now - previousTime)) % duration;
      previousTime = now;
      if (now - lastPaint >= 30) {
        paint();
        lastPaint = now;
      }
      frame = requestAnimationFrame(tick);
    }

    function pause() {
      if (frame === undefined) return;
      cancelAnimationFrame(frame);
      frame = undefined;
    }

    function sync() {
      if (!demo.visible || document.hidden || motion.matches) {
        pause();
        return;
      }
      if (frame !== undefined) return;
      prepareRoutes();
      if (!duration) return;
      previousTime = performance.now();
      lastPaint = 0;
      frame = requestAnimationFrame(tick);
    }

    demos.set(svg, demo);
    observer.observe(svg);
  }

  document.querySelectorAll(".signal-demo svg").forEach(mount);
  const scaleView = byId("scaleAtlas").querySelector(".schematic-view");
  new MutationObserver(() => {
    for (const [svg, demo] of demos) {
      if (svg.isConnected) continue;
      demo.pause();
      observer.unobserve(svg);
      demos.delete(svg);
    }
    mount(scaleView.querySelector(".signal-demo svg"));
  }).observe(scaleView, { childList: true });

  function syncDemos() {
    demos.forEach(demo => demo.sync());
  }

  document.addEventListener("visibilitychange", syncDemos);
  motion.addEventListener("change", syncDemos);
}

{
  const lab = byId("tgvLab");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const stepDuration = 8000;
  const controls = document.createElement("div");
  controls.className = "tgv-tour-header";
  controls.innerHTML = `<div class="tour-tools tgv-tour-controls">
    <div class="tour-position"><span class="tgv-tour-position"></span><strong></strong></div>
    <div class="tour-controls"><button class="primary" type="button"></button></div>
  </div><div class="tgv-tour-progress" aria-hidden="true"><span></span></div>`;
  const button = controls.querySelector("button");
  const position = controls.querySelector(".tgv-tour-position");
  const stageTitle = controls.querySelector("strong");
  const progress = controls.querySelector(".tgv-tour-progress span").animate(
    [{transform: "scaleX(0)"}, {transform: "scaleX(1)"}],
    {duration: stepDuration * tgvStages.length, fill: "both"},
  );
  progress.pause();
  lab.querySelector(".schematic-options").before(controls);

  let visible = false;
  let wantsPlay = !motion.matches;
  let started = false;
  let finished = false;
  let stagePreview = false;
  let step = 0;
  let remaining = stepDuration;
  let startedAt = 0;
  let timer;
  let drawing;
  let drawingStage;

  function pauseTimer() {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    remaining = Math.max(0, remaining - (performance.now() - startedAt));
  }

  function advance() {
    timer = undefined;
    remaining = stepDuration;
    if (step + 1 === tgvStages.length) {
      finished = true;
      wantsPlay = false;
    } else {
      step += 1;
      showTgv(tgvStages[step].key);
    }
    sync();
  }

  function updateDrawing(visual, animate) {
    const next = visual.querySelector(".schematic-art > svg:not(.tgv-art-previous)");
    if (next === drawing) return;

    if (drawing && animate && drawingStage !== visual.dataset.stage) {
      const outgoing = drawing;
      outgoing.querySelectorAll(".tgv-stage-effect").forEach(effect => effect.remove());
      outgoing.classList.add("tgv-art-previous");
      outgoing.setAttribute("aria-hidden", "true");
      outgoing.addEventListener("animationend", event => {
        if (event.target === outgoing) outgoing.remove();
      });
      next.after(outgoing);
    }
    drawing = next;
    drawingStage = visual.dataset.stage;
  }

  function sync() {
    const onScreen = visible && !document.hidden;
    const playing = onScreen && wantsPlay && !finished;
    const visual = lab.querySelector(".tgv-visual");
    if (playing && timer === undefined) {
      started = true;
      startedAt = performance.now();
      timer = setTimeout(advance, remaining);
    }
    if (!playing) pauseTimer();
    const animate = onScreen && !motion.matches && (playing || stagePreview);
    if (animate) visual.classList.add("tgv-motion-started");
    visual.classList.toggle("tgv-motion-running", animate);
    updateDrawing(visual, animate);
    position.textContent = `第 ${step + 1} 步／共 ${tgvStages.length} 步`;
    stageTitle.textContent = tgvStages[step].label;
    const stepElapsed = playing ? performance.now() - startedAt : 0;
    progress.currentTime = finished ? stepDuration * tgvStages.length
      : step * stepDuration + Math.min(stepDuration, stepDuration - remaining + stepElapsed);
    if (playing && !motion.matches) progress.play();
    else progress.pause();
    button.textContent = finished ? "從頭播放導覽" : wantsPlay && started ? "暫停導覽" :
      started ? "繼續導覽" : "播放導覽";
    button.setAttribute("aria-pressed", String(wantsPlay && started));
  }

  button.addEventListener("click", () => {
    if (finished) {
      step = 0;
      remaining = stepDuration;
      finished = false;
      showTgv(tgvStages[step].key);
    }
    stagePreview = false;
    wantsPlay = !wantsPlay || !started;
    sync();
  });

  lab.addEventListener("click", event => {
    const fill = event.target.closest("button[data-fill]");
    if (fill) {
      const visual = lab.querySelector(".tgv-visual");
      viaFill = fill.dataset.fill;
      visual.dataset.fill = viaFill;
      setPressed(visual.querySelector(".tgv-fill"), "fill", viaFill);
      if (!wantsPlay && visual.dataset.stage === "fill") stagePreview = true;
      sync();
      return;
    }

    if (!event.target.closest("button[data-view]")) return;
    pauseTimer();
    const key = lab.querySelector(".tgv-visual").dataset.stage;
    step = tgvStages.findIndex(stage => stage.key === key);
    remaining = stepDuration;
    wantsPlay = false;
    started = true;
    finished = false;
    stagePreview = true;
    sync();
  });

  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .15;
    sync();
  }, { threshold: .15 }).observe(lab.querySelector(".schematic-view"));
  document.addEventListener("visibilitychange", sync);
  motion.addEventListener("change", () => {
    if (motion.matches) wantsPlay = false;
    sync();
  });
  sync();
}
