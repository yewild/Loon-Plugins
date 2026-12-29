// 铁路12306 去广告脚本（Wild 自用）
// 两条线：
// 1. ad.12306.cn/ad/ser/getAdList —— 开屏与应用内各广告位，本地秒回空广告；
//    开屏位 placementNo=0007 回假素材并把 skipTime 压到 0 秒，避免白页久等。
// 2. mobile.12306.cn/otsmobile/app/mgs/mgw.htm —— 只掐首页运营数据
//    (operation-type = com.cars.otsmobile.newHomePageBussData)，
//    其他购票、订单请求原样放行。
// 逻辑参考社区公开脚本的接口处理方式（kokoryh、your98k、kiki），代码为自写。

const url = $request.url || "";

if (url.indexOf("/ad/ser/getAdList") !== -1) {
  let placementNo = "";
  try {
    placementNo = JSON.parse($request.body || "{}").placementNo || "";
  } catch (e) {}

  let body;
  if (placementNo === "0007") {
    // 开屏位：假素材（图片地址无效，不会去加载）+ 倒计时 0 秒
    body = JSON.stringify({
      code: "00",
      materialsList: [{ billMaterialsId: "1", filePath: "#", creativeType: 1 }],
      advertParam: { skipTime: 0 }
    });
  } else if (placementNo === "G0054") {
    body = JSON.stringify({ code: "00", materialsList: [{}] });
  } else {
    body = JSON.stringify({ code: "00", message: "无广告返回" });
  }

  $done({
    response: {
      status: 200,
      headers: { "Content-Type": "application/json" },
      body: body
    }
  });
} else if (url.indexOf("/otsmobile/app/mgs/mgw.htm") !== -1) {
  const headers = $request.headers || {};
  let operationType = "";
  for (const key in headers) {
    if (key.toLowerCase() === "operation-type") {
      operationType = headers[key];
      break;
    }
  }

  const blocked = [
    "com.cars.otsmobile.newHomePageBussData", // 首页运营数据
    "integration.activityBanner", // 活动横幅
    "paySuccBuss.bussEntryShow" // 支付成功页商业推广
  ];
  if (blocked.some((t) => operationType.indexOf(t) !== -1)) {
    $done(); // 掐断运营/广告位请求
  } else {
    $done({}); // 其他请求原样放行
  }
} else {
  $done({});
}
