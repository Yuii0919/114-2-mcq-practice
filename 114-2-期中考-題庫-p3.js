/* eslint-disable max-len */
// 114-2 期中考選擇題 — 試卷三、四（原文）
window.__P3 = [
  {
    title: "試卷三：子查詢與 INSERT",
    score: "[12.50]",
    questions: [
      {
        num: 1,
        stem: "關於子查詢(Sub-Query)的敘述，下列何者錯誤？",
        opts: [
          { k: "a", t: "在SELECT敘述內還有SELECT敘述，位於內部的SELECT敘述就稱為子查詢" },
          { k: "b", t: "子查詢必須使用中括弧[ ]括起來" },
          { k: "c", t: "子查詢與原本主要查詢之間，可以依據相依關係分為獨立子查詢與相互關聯子查詢兩種" },
          { k: "d", t: "子查詢的傳回資料可分為單一欄位單筆記錄、單一欄位多筆記錄及多個欄位多筆記錄三種" },
        ],
      },
      {
        num: 2,
        stem: "關於INSERT的敘述，下列何者錯誤？",
        opts: [
          { k: "a", t: "INSERT敘述主要是針對整筆資料列的新增" },
          { k: "b", t: "當資料表之間存在關聯性時，INSERT資料必須先新增子資料表資料，再新增父資料表資料" },
          { k: "c", t: "從某一個資料表中挑選資料，並輸出至另一個新的資料表，可以使用SELECT...INTO...語法" },
          { k: "d", t: "從某一個資料表中挑選資料，並新增至另一個已存在的資料表，可以使用INSERT INTO...SELECT...語法" },
        ],
      },
      {
        num: 3,
        stem: "若是要將資料表A的資料，新增至已存在的資料表B，應該用哪個語法？",
        opts: [
          { k: "a", t: "INSERT INTO...SELECT..." },
          { k: "b", t: "SELECT...INTO..." },
          { k: "c", t: "INSERT INTO...VALUES(...)" },
          { k: "d", t: "以上皆可" },
        ],
      },
      {
        num: 4,
        stem: "若是要將資料表A的資料，新增至新的資料表B，應該用哪個語法？",
        opts: [
          { k: "a", t: "INSERT INTO...SELECT..." },
          { k: "b", t: "SELECT...INTO..." },
          { k: "c", t: "INSERT INTO...VALUES(...)" },
          { k: "d", t: "以上皆可" },
        ],
      },
      {
        num: 5,
        stem:
          "您有下列資料表定義：\nCREATE TABLE Road\n(RoadID INTEGER NOT NULL,\nDistance INTEGER NOT NULL)\nRoad資料表包含下列資料：\n您執行下列陳述式：INSERT INTO Road VALUES (1234, 36)結果是什麼？\nRoadID \tDistance\n1234 \t22\n1384 \t34",
        opts: [
          { k: "a", t: "發生錯誤，指出不允許重複的ID" },
          { k: "b", t: "發生錯誤，指出不允許NULL" },
          { k: "c", t: "在資料表中新資料列" },
          { k: "d", t: "語法錯誤" },
        ],
      },
      {
        num: 6,
        multi: true,
        pick: 2,
        stem:
          "您有一個資料庫資料表包含以下資料行，詳見下方附圖。\n您必須在資料表中插入下列記錄：\n請問您可以使用哪兩個SQL述式?請選擇2個答案。)\nStreetAddress \tCity \tState PostalCode\n1234 Main Street Dallas TX \t75201",
        opts: [
          {
            k: "a",
            t:
              "INSERT INTO AddressInfo ('1234 Main Street', 'Dallas', 'TX', '75201')\nVALUES ([StreetAddress], [City], [State], [PostalCode])",
          },
          {
            k: "b",
            t:
              "INSERT INTO AddressInfo ([StreetAddress], [City], [State], [PostalCode])\nVALUES ('1234 Main Street', 'Dallas', 'TX', '75201')",
          },
          {
            k: "c",
            t:
              "UPDATE AddressInfo\nSET [StreetAddress] = '1234 Main Street', [City] = 'Dallas', [State] = 'TX', [PostalCode] = '75201'",
          },
          {
            k: "d",
            t: "INSERT INTO AddressInfo\nVALUES ('1234 Main Street', 'Dallas', 'TX', '75201')",
          },
        ],
      },
      {
        num: 7,
        stem: "請問哪一個SQL陳述式是資料操語言(DML)陳述式？",
        opts: [
          { k: "a", t: "SELECT * INTO Employee FROM NewHires" },
          {
            k: "b",
            t:
              "INSERT INTO Employee\nVALUES (' Jack Smith');",
          },
          {
            k: "c",
            t:
              "SELECT EmployeeName FROM Employee\nWHERE EmployeeName = 'Jack Smith';",
          },
          {
            k: "d",
            t:
              "ALTER TABLE Employee\nADD EmployeeName Varchar;",
          },
        ],
      },
      {
        num: 8,
        stem:
          "您有一個名為Product的資料表包含以下資料。\nProductID 資料行是主索引鍵。CategoryID資料行是名為Category之個別資料表的外部索引鍵。\n您執行了下列陳述式:\nINSERT INTO Product\nVALUES (3296, 'Table', 4444)\n請問結果為何？\nProductID ProductName CategoryID\n3296 \tSpoon \t2222\n1114 \tChair \t4444",
        opts: [
          { k: "a", t: "語法錯誤" },
          { k: "b", t: "Category資料表中的新資料列" },
          { k: "c", t: "外部索引鍵條件約束違規" },
          { k: "d", t: "Product資料表中的新資料列" },
          { k: "e", t: "主索引鍵條件約束違規" },
        ],
      },
    ],
  },
  {
    title: "試卷四：UPDATE",
    score: "[11.11]（第9題試卷所印為 [11.12]）",
    questions: [
      {
        num: 1,
        stem: "關於UPDATE的敘述，下列何者正確？",
        opts: [
          { k: "a", t: "UPDATE主要是針對已經存在的資料做異動" },
          {
            k: "b",
            t:
              "更新資料時，要特別注意目的資料的條件為何，倘若沒有加上WHERE的條件篩選，將會造成整個資料表內容全部\n被更新",
          },
          {
            k: "c",
            t:
              "更新資料時，只要在SET後面加入所要更改的資料行與新值，每個資料行之間用逗號隔開，即可同時更新多個資料\n行",
          },
          { k: "d", t: "以上皆是" },
        ],
      },
      {
        num: 2,
        stem:
          "若是想要更新訂單資料表，將所有訂單的實際到貨日期清空，於SET處應如何撰寫？\nUPDATE 訂單\nSET ______________________",
        opts: [
          { k: "a", t: "實際到貨日期 is null" },
          { k: "b", t: "實際到貨日期 is not null" },
          { k: "c", t: "實際到貨日期 = null" },
          { k: "d", t: "實際到貨日期 <> null" },
        ],
      },
      {
        num: 3,
        stem:
          "若是想要更新訂單資料表，將所有實際到貨日期為空的訂單的實際到貨日期都變成2019/06/25，於Where處應如何撰\n寫？\nUPDATE 訂單\nSET 實際到貨日期 = '2019/06/25'\nWHERE _________________________",
        opts: [
          { k: "a", t: "實際到貨日期 is null" },
          { k: "b", t: "實際到貨日期 is not null" },
          { k: "c", t: "實際到貨日期 = null" },
          { k: "d", t: "實際到貨日期 <> null" },
        ],
      },
      {
        num: 4,
        stem: "您需要使用Employee這個現有資料中的資料填入名為EmployeeCopy的資料表。\n請問您應該使用哪一個陳述式？",
        opts: [
          {
            k: "a",
            t:
              "COPY * INTO Employee\nSELECT *\nFROM Employee",
          },
          {
            k: "b",
            t:
              "INSERT INTO EmployeeCopy\nSELECT *\nFROM Employee",
          },
          {
            k: "c",
            t:
              "SELECT *\nINTO EmployeeCopy\nSELECT *\nFROM Employee",
          },
          {
            k: "d",
            t:
              "INSERT *\nFROM Employee\nINTO EmployeeCopy",
          },
        ],
      },
      {
        num: 5,
        stem:
          "您有一個名為 Product 的資料表。Product 資料表包含ProductDescrption和ProductCategory的資料行。\n您需要將Product 資料表中所有湯匙的ProductCategory值都變更為43。\n如果ProductDescrption為spoon，就表示項目是湯匙。\n請問您應該使用哪一個陳述式？",
        opts: [
          {
            k: "a",
            t:
              "UPDATE Product\nWHERE ProductDescription = 'spoon'\nSET ProductCategory = 43",
          },
          {
            k: "b",
            t:
              "SET Product\nWHERE ProductDescription = 'spoon'\nTO ProductCategory = 43",
          },
          {
            k: "c",
            t:
              "UPDATE Product\nSET ProductCategory = 43\nWHERE ProductDescription = 'spoon'",
          },
          {
            k: "d",
            t:
              "SET Product\nTO ProductCategory = 43\nWHERE ProductDescription = 'spoon'",
          },
        ],
      },
      {
        num: 6,
        stem:
          "Products資料表包含以下資料：\n請問哪一個查詢會將商品1的價格提高6%？\nItemNumber ItemName \tItemDescription \tPrice\n1 \tBonbon Box \tChocolate Truffles, Black Forest Truffles, and Cherry Bonbons \t24.95\n2 Brownie Mini\nBites\nCaramel Nut, German Chocolate, Chocolate Swirl, and Double\nDutch Brownies 14.95\n3\nCappuccino\nCompanion\nCollection\nTasty treats to accompany your favorite java.Includes\nStrawberry Thumbprints, Chocolate Chip Cookies, and\nBiscotti.\n21.5\n4 Citrus Cooler\nGift Box\nRefreshing citrus cookies, including Orange Chiffon\nMeltaways, Key Lime Bars, Lemon Coolers, and Tangerine\nCoconut Smoothies\n19.99\n5 Fruit Jewels\nAssortment\nFruity Favorites, including Apricot Jewels, Cherry Bonbons,\nCoconut Patties, and Strawberry Thumbprints 29.99",
        opts: [
          {
            k: "a",
            t:
              "USE Products\nSET Price = Price * 1. 06\nWHERE ItemNumber = 1;",
          },
          {
            k: "b",
            t:
              "SET Price = Price * 1. 06\nFROM Products\nWHERE ItemNumber = 1;",
          },
          {
            k: "c",
            t:
              "UPDATE Products\nSET Price = Price * 1. 06\nWHERE ItemNumber = 1;",
          },
          {
            k: "d",
            t:
              "ALTER Products\nSET Price = Price * 1.06\nWHERE ItemNumber = 1;",
          },
        ],
      },
      {
        num: 7,
        stem:
          "您接受了某間地方慈機構的IT實習工作。該慈機構要求您使用一個名為Volunteer的資料庫資料表來保留志工的記錄。這\n個資料表包含以下資料行和資料列：\n當志工資訊變更時，您就必須更新資料表。\n您需要將Tia名字變更為Kimberly。\n請問您應該選擇哪一個陳述式？",
        opts: [
          {
            k: "a",
            t:
              "SET Volunteer\nWHERE GivenName = 'Tia'",
          },
          {
            k: "b",
            t:
              "UPDATE Volunteer\nID GivenName\n1 \tTia\n2 \tSusana\n3 \tJoey\nSET GivenName = 'Kimberly'\nWHERE GivenName = 'Tia'",
          },
          {
            k: "c",
            t:
              "UPDATE GivenName = 'Kimberly'\nFROM Volunteer\nWHERE GivenName = 'Tia'",
          },
          {
            k: "d",
            t:
              "SET GivenName = 'Kimberly'\nFROM Volunteer\nWHERE GivenName = 'Tia'",
          },
        ],
      },
      {
        num: 8,
        stem:
          "您建立了下列名為LoanedBooks的資料表，其中列出您借給朋友的書籍數目。\n舊金山的Harry歸還了您的書籍。\n請問哪一個陳述式可正確更新您的資料表？\nID Name \tCity \tBooks\n1 \tHarry \tNew York \t2\n2 \tSally \tSan Francisco 3\n3 \tSue \tChicago \t0\n4 \tHarry \tSan Francisco 3\n5 \tWilliam Detroit \t1",
        opts: [
          {
            k: "a",
            t:
              "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name = 'Harry' OR City = 'San Francisco')",
          },
          {
            k: "b",
            t:
              "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name = 'Harry' AND City = 'San Francisco')",
          },
          {
            k: "c",
            t:
              "UPDATE LoanedBooks\nSET Books = 0\nWHERE (Name In 'Harry', 'San Francisco')",
          },
          {
            k: "d",
            t:
              "INSERT INTO LoanedBooks\nSET Books = 0\nWHERE ID = 4",
          },
        ],
      },
      {
        num: 9,
        stem: "請問哪一個SQL陳述式是資料操語言(DML)陳述式？",
        opts: [
          { k: "a", t: "SELECT * INTO Employee FROM NewHires" },
          {
            k: "b",
            t:
              "INSERT INTO Employee\nVALUES (' Jack Smith');",
          },
          {
            k: "c",
            t:
              "SELECT EmployeeName FROM Employee\nWHERE EmployeeName = 'Jack Smith';",
          },
          {
            k: "d",
            t:
              "ALTER TABLE Employee\nADD EmployeeName Varchar;",
          },
        ],
      },
    ],
  },
];
