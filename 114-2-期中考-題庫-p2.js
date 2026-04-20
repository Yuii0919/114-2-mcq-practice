/* eslint-disable max-len */
// 114-2 期中考選擇題 — 試卷二（原文）
window.__P2 = [
  {
    title: "試卷二：彙總函數、查詢與合併",
    score: "[4.00]",
    questions: [
      {
        num: 1,
        stem: "下列哪個函數是SQL DML的彙總函數？",
        opts: [
          { k: "a", t: "COUNT()：計數筆數函數" },
          { k: "b", t: "MAX()：最大值函數" },
          { k: "c", t: "AVG()：平均函數" },
          { k: "d", t: "以上皆是" },
        ],
      },
      {
        num: 2,
        stem:
          "下列哪個函數不是SQL DML的彙總函數？A.SUM()：加總函數、B.ROUND()：四捨五入函數、C.LEN()：計算字串長度函\n數、D.MIN() ：最小值函數",
        opts: [
          { k: "a", t: "AB" },
          { k: "b", t: "BC" },
          { k: "c", t: "AD" },
          { k: "d", t: "CD" },
        ],
      },
      {
        num: 3,
        stem: "SQL DML語法中，針對彙總後的資料進行條件篩選，要使用哪個敘述子句？",
        opts: [
          { k: "a", t: "WHERE" },
          { k: "b", t: "ORDER BY" },
          { k: "c", t: "HAVING" },
          { k: "d", t: "GROUP BY" },
        ],
      },
      {
        num: 4,
        stem: "關於子查詢(Sub-Query)的敘述，下列何者錯誤？",
        opts: [
          { k: "a", t: "在SELECT敘述內還有SELECT敘述，位於內部的SELECT敘述就稱為子查詢" },
          { k: "b", t: "子查詢必須使用中括弧[ ]括起來" },
          { k: "c", t: "子查詢與原本主要查詢之間，可以依據相依關係分為獨立子查詢與相互關聯子查詢兩種" },
          { k: "d", t: "子查詢的傳回資料可分為單一欄位單筆記錄、單一欄位多筆記錄及多個欄位多筆記錄三種" },
        ],
      },
      {
        num: 5,
        stem:
          "請問哪一個SQL陳述式會傳回訂單數目少於50的國家/地區以及各國家/地區的訂單數目?\norderID代表個別訂單、Country代表國家/地區，而Orders代表單數目。",
        opts: [
          {
            k: "a",
            t:
              "SELECT Country, orderID\nFROM Orders\nWHERE COUNT(orderID) ＜ 50\nGROUP BY Country;",
          },
          {
            k: "b",
            t:
              "SELECT COUNT(orderID), Country\nFROM Orders\nHAVING COUNT(orderID) ＜ 50\nGROUP BY Country;",
          },
          {
            k: "c",
            t:
              "SELECT Country, orderID\nFROM Orders\nGROUP BY Country\nWHERE COUNT (orderID) ＜50;",
          },
          {
            k: "d",
            t:
              "SELECT COUNT (orderID), Country\nFROM Orders\nGROUP BY Country\nHAVING COUNT(orderID) ＜ 50;",
          },
        ],
      },
      {
        num: 6,
        stem:
          "Customers 資料表包含以下資料：\n您需要建立一個查詢來傳回包含LastName、PhoneNumber以及Extension且分機為有效號碼的結果集。此結果集應該依照\n客戶的姓氏來排序。\nID FirstName LastName \tPhoneNumber Extension\n1 \tHope \tRagabash \t(123)555-0111 NULL\n2 \tLuna \tFaltor \t(123)555-0112 NULL\n3 \tMickey \tSassafras \t(123)555-0113 12\n4 \tMinnie \tHemingway (123)555-0114 77\n5 \tSherlock \tSteam \t(123)555-0115 NULL\n程式碼如下：\nSELECT LastName, PhoneNumber, Extension\nFROM Customers\nWHERE \t1 \t2\n3 \tLastName;\n請將下方的程式碼片段排列到上方缺失的正確位置。每個程式碼片段可能只使用一次，也可能使用多次，甚至完全用不到。\n1. (A) PhoneNumber (B) NOT NULL\n(C) IS NOT NULL (D) Extension\n(E) <> NULL\n2. (A) PhoneNumber (B) NOT NULL\n(C) IS NOT NULL (D) Extension\n(E) <> NULL\n3. (A) GROUP BY \t(B) HAVING\n(C) ORDER BY \t(D) SORT BY",
        opts: [
          { k: "a", t: "A、B、D" },
          { k: "b", t: "D、C、C" },
          { k: "c", t: "D、C、D" },
          { k: "d", t: "A、C、D" },
        ],
      },
      {
        num: 7,
        stem:
          "有一個名為PlayerStat的資料表包含以下欄位：\n您需要針對TeamID為1的隊伍顯示每位隊員的總分數，程式碼如下：\nSELECT PlayerID, \t1\nFROM PlayerStat\n2 \tTeamID = 1\n3 \t4\n請將下方A~G的程式碼片段排列到上方缺失的正確位置。每個程式碼片段可能只使用一次，也可能使用多次，甚至完全用不\n到。\nA. PlayerlD B. COUNT \tC. GROUP BY\nD. TeamID E. WHERE \tF. SUM(Points)\nG. HAVING\n請問填入的程式碼片段順序為何？\n欄位 \t資料類型 \t允許Null\nPlayerID \tINT \tFALSE\nTeamID \tINT \tFALSE\nGameDate DATETIME TRUE\nPoints \tINT \tTRUE",
        opts: [
          { k: "a", t: "F、C、D、B" },
          { k: "b", t: "D、C、E、F" },
          { k: "c", t: "F、E、C、A" },
          { k: "d", t: "B、E、F、D" },
        ],
      },
      {
        num: 8,
        stem: "請問哪一個查詢會正確傳回ship_state不含德州(TX)和亞利桑那州(AZ)之所有訂單的結果集？",
        opts: [
          { k: "a", t: "SELECT * FROM Orders WHERE NOT ship_state = 'TX' AND NOT ship_state = 'AZ';" },
          { k: "b", t: "SELECT * FROM Orders WHERE ship_state NOT = 'TX' OR ship_state NOT = 'AZ';" },
          { k: "c", t: "SELECT * FROM Orders WHERE ship_state NOT = 'TX' AND ship_state NOT= 'Z';" },
          { k: "d", t: "SELECT * FROM Orders WHERE NOT ship_state = 'TX' OR NOT ship_state = 'AZ';" },
        ],
      },
      {
        num: 9,
        stem:
          "您有一個儲存客戶相關資訊的Customer資料表，以及一個儲存已提交訂單相關資訊的Order資料表。每個資料表都含有一\n個CustomerID資料行。您使用個別資料表中的CustomerID資料行來聯結這兩個資料表。\n您執行了一個選取下列資料的查詢：\nl 所有客戶及其訂單\nl 沒有任何訂單的客戶\n請問這些結果代表哪一種聯結？",
        opts: [
          { k: "a", t: "inner join(內部聯結)" },
          { k: "b", t: "full join(完整聯結)" },
          { k: "c", t: "complete join(完全聯結)" },
          { k: "d", t: "partial join(部分聯結)" },
        ],
      },
      {
        num: 10,
        stem:
          "您有兩個資料表，分別名為Cars與Colors，其定義如下。這兩個資料表會透過ColorID建立關聯。\nCars資料表\nColors資料表\n您執行了下列SQL陳述式：\nSELECT *\nFROM Cars\nLEFT OUTER JOIN Colors\nON Cars.ColorID = Colors.ColorID\n請問此SQL陳述式會傳回多少個資料列？\nCar type Car model ColorID\nSedan \t2-door \t2\nTruck \t4-door \tNULL\nMinivan 3-door \t1\nColor ColorID\nRed \t1\nGold 2",
        opts: [
          { k: "a", t: "0" },
          { k: "b", t: "2" },
          { k: "c", t: "3" },
          { k: "d", t: "6" },
        ],
      },
      {
        num: 11,
        stem:
          "ItemsOnOrder資料表包含以下資料：\n您需要建立一個查詢來顯示訂單總數、平均單行商品總計、最高單行商品總計，以及所有訂購商品的總計。\nLineItemIotal代表單行商品總計。\n請問您應該使用哪一個查詢？\nID \tItemNumber Quantity UnitPrice LineItemTotal\n100 \t1 \t10 \t24.95 \t249.5\n100 \t2 \t25 \t14.95 \t373.75\n100 \t3 \t25 \t19.99 \t499.75\n101 \t4 \t10 \t25 \t250\n102 \t5 \t10 \t29.99 \t299",
        opts: [
          {
            k: "a",
            t:
              "SELECT SUM(ID), AVG(LineItemIotal), MAX(LineItemIotal), SUM(LineItemIotal)\nFROM ItemsOnOrder",
          },
          {
            k: "b",
            t:
              "SELECT COUNT(ID), AVG(LineItemTotal), MAX(LineItemTotal), SUM(LineItemTotal)\nFROM ItemsOnOrder;",
          },
          {
            k: "c",
            t:
              "SELECT COUNT(ID), AVG(UnitPrice+Quantity), MAX(UnitPrice+Quantity), SUM(UnitPrice+Quantity)\nFROM ItemsOnOrder\nGROUP BY ItemNumber, LineItemTotal",
          },
          {
            k: "d",
            t:
              "SELECT COUNT(ID), AVG(LineItemTotal), MAX(LineItemTotal), SUM(LineItemTotal)\nFROM ItemsOnOrder\nHAVING ItemNumber, Quantity, UnitPrice",
          },
        ],
      },
      {
        num: 12,
        stem:
          "您執行了下列查詢：\nSELECT EmployeeID, FirstName, DepartmentName\nFROM Employee, Department\n這種作業稱為：",
        opts: [
          { k: "a", t: "等聯結。" },
          { k: "b", t: "笛卡兒乘積。" },
          { k: "c", t: "交集。" },
          { k: "d", t: "外部聯結。" },
        ],
      },
      {
        num: 13,
        stem:
          "下列名為Building的資料表儲存了數棟大樓的相關資料及其最新的檢查日期。\nAddress欄位儲存的是大樓的地址。InspectionDate是最新的檢日查期。InspectionDate欄位中的NULL值代表大樓尚未檢查。\n您需要顯示最早完成檢查的10棟大樓地址，程式碼如下：\nSELECT \t1 \tAddress\nFROM Building\nWHERE InspectionDate \t2\n3 \tInspectionDate\n請將下方的程式碼片段排列到上方缺失的正確位置。每個程式碼片段可能只使用一次，也可能使用多次，甚至完全用不到。\nA. COUNT \tB. IS NOT NULL C. ORDER BY\nD. HAVING E. GROUP BY \tF. IS NULL\nG. TOP 10\n請問填入的程式碼片段順序為何？\n欄位 \t資料類型 \t允許Null\nBuildingID \tINT \tFALSE\nAddress \tVARCHAR(100) FALSE\nInspectorID \tCHAR(3) \tTRUE\nInspectionDate DATETIME \tTRUE",
        opts: [
          { k: "a", t: "A、C、F" },
          { k: "b", t: "A、D、E" },
          { k: "c", t: "B、D、E" },
          { k: "d", t: "G、B、C" },
        ],
      },
      {
        num: 14,
        stem:
          "您需要針對students資料表建立一份報表。此報表必須符合下列需求：\nl 顯示在2020年6月1日當天或之後註冊的所有學生。\nl 顯示在2020年畢業的所有學生。\nl 按照註冊順序傅回結果集，最新的註冊日期列在第一個。\nenrollment_date會指定註冊日期。graduation_date指定畢業日期。如果acadmics_status為Graduated，就表示學生已畢業。\n請問您應該使用哪一個查詢？",
        opts: [
          {
            k: "a",
            t:
              "SELECT * FROM students\nWHERE enrollment_date ＞= '2020-06-01' AND academic_status='Graduated' AND graduation_date ＞=\n'2020-01-01'\nORDER BY enrollment_date ASC",
          },
          {
            k: "b",
            t:
              "SELECT * FROM students\nWHERE enrollment date ＞= '2020-06-01' AND academic status='Graduated' OR graduation date ＞= '2020-\n01-01'\nORDER BY enrollment_date",
          },
          {
            k: "c",
            t:
              "SELECT * FROM students\nWHERE enrollment_date ＞= '2020-06-01' OR academic_status='Graduated' OR graduation_date ＞= '2020-\n01-01'\nORDER BY enrollment_date DESC",
          },
          {
            k: "d",
            t:
              "SELECT * FROM students\nWHERE enrollment_date ＞= '2020-06-01' OR academic_status='Graduated' AND graduation_date ＞= '2020-01-01'\nORDER BY enrollment_date DESC",
          },
        ],
      },
      {
        num: 15,
        stem:
          "您建立了下列查詢來判斷Sample Movie是否只在Movie資料表中出現一次。\nSELECT Title\nFROM Movie\nWHERE Title = 'Sample Movie'\nORDER BY Title\nGROUP BY Title\nHAVING COUNT(*) = 1\n當您執行此查詢後，卻傳回語法錯誤。\n您需要修改查詢以正常執行(不發生錯誤)並傳回正確的結果。\n請問您應該採取下列哪一項做法？",
        opts: [
          { k: "a", t: "移除GROUP BY子句。" },
          { k: "b", t: "將HAVING子句更為HAVINGCOU(Title) = 1" },
          { k: "c", t: "移除ORDER BY子句。" },
          { k: "d", t: "將HAVING子句變更為HAVINGCOUNT(1) = 1" },
        ],
      },
      {
        num: 16,
        stem: "您正在撰寫一個SELECT陳述式找出名稱包含特定字元的所有產品。\n請問您應該在WHERE子句中使用哪一個關鍵字？",
        opts: [
          { k: "a", t: "BETWEEN" },
          { k: "b", t: "FETCH" },
          { k: "c", t: "IN" },
          { k: "d", t: "LIKE" },
        ],
      },
      {
        num: 17,
        stem:
          "Products資料表包含以下資料：\n請問哪一個查詢會在ItemDescription資料行出現Chocolate時擷取ItemName和Price？\nItemNumber ItemName \tItemDescription \tPrice\n1 \tBonbon Box \tChocolate Truffles, Black Forest Truffles, and Cherry Bonbons \t24.95\n2 Brownie Mini\nBites\nCaramel Nut, German Chocolate, Chocolate Swirl, and Double\nDutch Brownies 14.95\n3\nCappuccino\nCompanion\nCollection\nTasty treats to accompany your favorite java.Includes\nStrawberry Thumbprints, Chocolate Chip Cookies, and\nBiscotti.\n21.5\n4 Citrus Cooler\nGift Box\nRefreshing citrus cookies, including Orange Chiffon\nMeltaways, Key Lime Bars, Lemon Coolers, and Tangerine\nCoconut Smoothies\n19.99\n5 Fruit Jewels\nAssortment\nFruity Favorites, including Apricot Jewels, Cherry Bonbons,\nCoconut Patties, and Strawberry Thumbprints 29.99",
        opts: [
          {
            k: "a",
            t:
              "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription = 'Chocolate';",
          },
          {
            k: "b",
            t:
              "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription LIKE 'Chocolate';",
          },
          {
            k: "c",
            t:
              "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription IN '%Chocolate%';",
          },
          {
            k: "d",
            t:
              "SELECT ItemName, Price\nFROM Products\nWHERE ItemDescription LIKE '%Chocolate%';",
          },
        ],
      },
      {
        num: 18,
        stem: "您需要將兩個查詢的結果結合成單一結果，而且包含這兩個查詢中的所有資料列。\n請問您應該使用哪一個SQL陳述式？",
        opts: [
          { k: "a", t: "EXCEPT" },
          { k: "b", t: "UNION" },
          { k: "c", t: "JOIN" },
          { k: "d", t: "TRUNCATE" },
        ],
      },
      {
        num: 19,
        stem:
          "您是某間大學的資料庫管理員，該大學將學生資訊儲存在一個名為students的資料中。這個資料表具有一個名courseID的\n外部索引鍵，可連結courses資料表中的主索引鍵。\n您需要使用這兩個根據courseID配對的資料表來傳回學生姓名和課程名稱。\n您執行了下列查詢：\nSELECT students.name, courses.name FROM students\nOUTER JOIN courses WHERE student.courseID = courses.courseID\n此查詢會傳回錯誤。\n請問您該如何修正查詢？",
        opts: [
          {
            k: "a",
            t:
              "SELECT students.name, courses.name FROM students\nINNER JOIN courses WHERE students.courseID = courses.courseID",
          },
          {
            k: "b",
            t:
              "SELECT students.name, courses.name FROM students\nINNER JOIN courses ON students.courseID = courses.courseID",
          },
          {
            k: "c",
            t:
              "SELECT students.name, courses.name FROM students\nINNER JOIN ON courses\nWHERE students.courseID = courses.courseID",
          },
          {
            k: "d",
            t:
              "SELECT students.name, courses.name FROM students\nINNER JOIN ON students.courseID = courses.courseID",
          },
        ],
      },
      {
        num: 20,
        stem:
          "有一個名為Cars的資料庫資料表,其義下所。\n您設有下列SQL述式：\nSELECT *\nFROM Cars \tc\nWHERE c. Origin <> 'USA' AND c.Color < > 'Black'\n請問此SQL陳述式會傳回多少個資料列？\nType \tColor \tOrigin\nSedan \tRed \tJapan\nTruck \tRed \tUSA\nMinivan \tSilver \tJapan\nHatchback \tRed \tJapan\nCompact \tBlack \tJapan\nSUV \tSilver \tGermany\nConvertible Black \tUSA\nHybrid \tBlack \tGermany",
        opts: [
          { k: "a", t: "4" },
          { k: "b", t: "5" },
          { k: "c", t: "6" },
          { k: "d", t: "7" },
        ],
      },
      {
        num: 21,
        stem:
          "您有兩個資料表。每個資料表都有三個資料列。您建立了一個使用交叉聯結的SQL查詢。這個查詢不包含WHERE子句。\n請問這兩個資料表的笛卡兒乘積會包含多少個資料列？",
        opts: [
          { k: "a", t: "0" },
          { k: "b", t: "3" },
          { k: "c", t: "6" },
          { k: "d", t: "9" },
        ],
      },
      {
        num: 22,
        stem: "請問哪一個關鍵字會結合兩個查詢的結果並且僅傳回兩個結果集都有出現的資料列？",
        opts: [
          { k: "a", t: "UNION" },
          { k: "b", t: "INTERSECT" },
          { k: "c", t: "ALL" },
          { k: "d", t: "JOIN" },
        ],
      },
      {
        num: 23,
        stem: "請問哪一個查詢會傳回除了加州(CA)以外，其他所有州在2017年1月之後提交訂單的結果集？",
        opts: [
          {
            k: "a",
            t:
              "SELECT * FROM orders\nWHERE order_date ＞ '2017-01-01' OR ship_state ＜＞ 'CA'",
          },
          {
            k: "b",
            t:
              "SELECT * FROM orders\nWHERE order_date ＞ '2017-01-01' AND ship_state ＜＞ 'CA'",
          },
          {
            k: "c",
            t:
              "SELECT * FROM orders\nWHERE order_date ＞ '2017-01-01' AND ship_state LIKE 'CA'",
          },
          {
            k: "d",
            t:
              "SELECT * FROM orders\nWHERE order_date ＞ '2017-01-01' OR ship_state LIKE 'CA'",
          },
        ],
      },
      {
        num: 24,
        stem:
          "有一個名為Flight的資料表包含以下欄位：\n您需要顯示今天稍晚抵達美國紐約拉瓜迪亞機場(LGA)之所有航班的航班號碼。結果應該依照最近的抵達時間來排序，程式\n碼如下：\nSELECT FlightNumber FROM Flight\nWHERE DestinationAirport = 'LGA' \t1\nArrivalTime \t2 \tGETDATE( )\n3 \t4\n請將下方A~G的程式碼片段排列到上方缺失的正確位置。每個程式碼片段可能只使用一次，也可能使用多次，甚至完全用不\n到。\n請問填入的程式碼片段順序為何？\n1. (A) OR \t(B) AND\n2. (A) < \t(B) > \t(C) =\n3. (A) GROUP BY \t(B) ORDER BY\n4. (A) ArrivalTime ASC \t(B) ArrivalTime DESC\n欄位 \t資料類型 \t允許Null\nID \tINT \tFALSE\nFlightNumber \tVARCHAR(8) FALSE\nOriginAirport \tCHAR(3) \tFALSE\nDestinationAirport CHAR(3) \tFALSE\nDepartureTime \tDATETIME \tFALSE\nArrivalTime \tDATETIME \tFALSE",
        opts: [
          { k: "a", t: "B、B、B、B" },
          { k: "b", t: "A、A、A、A" },
          { k: "c", t: "A、A、B、B" },
          { k: "d", t: "B、B、A、A" },
        ],
      },
      {
        num: 25,
        stem:
          "您有一個名為Employee的資料表，其中包含下列資料行：\nEmployeeID\nEmployeeName\n請問您應該使用哪一個陳述式來傳回資料表中的資料列數目?",
        opts: [
          { k: "a", t: "SELECT *\nFROM Employee" },
          { k: "b", t: "SELECT COUNT(*)\nFROM Employee" },
          { k: "c", t: "SELECT SUM(*)\nFROM Employee" },
          { k: "d", t: "SELECT COUNT(rows)\nFROM Employee" },
        ],
      },
    ],
  },
];
