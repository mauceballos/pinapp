export const retrieveInformation = (method, alias, url, options = {}) => {
  cy.request({
    method,
    url,
    ...options,
  }).as(alias);
};

export const clickElement = (selector, name) => {
  if (name) {
    cy.contains(selector, name).should("not.be.disabled").click();
  } else {
    getElement(selector).should("not.be.disabled").click();
  }
};

export const clickForceElement = (selector, name) => {
  if (name) {
    cy.contains(selector, name).click({ force: true });
  } else {
    getElement(selector).click({ force: true });
  }
};

export const clickButtonByName = (locator , productName) => {
  cy.contains(locator, productName).find('button').click({ force: true });
}

export const checkElement = (selector, timeout) => {
  return getElement(selector, { timeout: timeout } ).should("be.visible");
};

export const addProductToCartByName = (productName) => {
  clickButtonByName('.inventory_item', productName);
}

export const checkAndClick = (locator, timeout) => {
  checkElement(locator, timeout);
  clickElement(locator);
};


export const checkMultiElement = (elements, timeout) => {
  return elements.forEach((element) => {
    const locator =
      typeof element === "object" && "locator" in element
        ? element.locator
        : element;
    checkElement(locator, timeout);
  });
};

export const fillField = (selector, text) => {
  getElement(selector).clear().type(text);
};

export const checkElementWithText = (selector, timeout, defaultOption) => {
  return getElement(selector, { timeout: timeout })
    .should("be.visible")
    .should("have.text", defaultOption);
};

export const checkElementContainsText = (selector, timeout, defaultOption) => {
  return getElement(selector, { timeout: timeout })
    .should("be.visible")
    .should("contain", defaultOption);
};

export const checkElementContainsTextwithOutSpace = (
  selector,
  timeout,
  defaultOption,
  replaceString,
  replcaeTo,
) => {
  return getElement(selector, { timeout: timeout })
    .should("exist")
    .and("be.visible")
    .then(($el) => {
      const text = $el.text().replace(replaceString, replcaeTo);
      expect(text).to.contain(defaultOption);
    });
};

export const getElement = (selector) => {
  return cy.get(selector);
};

export const elementsLength = (xpathSelector) => {
  cy.xpath(xpathSelector).should(($el) => {
    const elements = $el.length;
  });
};

export const navigate = (url) => {
  cy.visit(url, {
    timeout: 40000,
    // failOnStatusCode: false
  });
};

export const selectBarCssOption = (option) => {
  getElement(option, { timeout: 10000 }).should("be.visible").click();
};

export const checkTextsAreNotEmpty = (webElement) => {
  getElement(webElement).then(($els) => {
    let array = Cypress._.map(Cypress.$.makeArray($els), "innerText");
    validationWhenArrayIsNotEmpty(array);
  });
};

export const getElementText = (webElement) => {
  return getElement(webElement).then(($elements) => {
    return Cypress.$.map($elements, (el) => Cypress.$(el).text().trim()).get();
  });
};

export const getTexts = (webElement) => {
  return getElement(webElement).then(($element) => {
    return $element.text().trim().split(/\s{2,}/); // Divide por 2 o más espacios
  });
};

export const getTextsWithoutCharacter = (webElement, val) => {
  return getElement(webElement).then(($element) => {
    return $element.text().replaceAll(val, "").trim();
  });
};

export const getElementSplitted = (
  webElement,
  separatorElement,
  pos,
  separatorElement_2,
  pos_2,
) => {
  if (separatorElement_2 != undefined && pos_2 != undefined) {
    return webElement.split(separatorElement)[pos].split(separatorElement_2)[
      pos_2
    ];
  } else {
    return webElement.split(separatorElement)[pos];
  }
};

export const getListText = (webElement, separatorElement) => {
  getElement(webElement).should(($) => {
    const list = $.map((i, el) => Cypress.$(el).text());
    let aa = list.split(separatorElement)[1];
    return aa.get();
  });
};

export const getArrayFromString = (list) => {
  let array1 = list.split(",");
  const set = new Set([array1]);
  Array.from(set);
  return Array;
};

export const random = (min, max) =>
  Math.floor(Math.random() * (max - min)) + min;

export const checkDates = (webElement, type) => {
  const { _ } = Cypress;
  const toStrings = (cells$) => _.map(cells$, "textContent");
  const toDates = (dates) => _.map(dates, Date);
  getElement(webElement)
    .then(toStrings)
    .then(toDates)
    .then((dates) => {
      if (type) {
        expect(dates, "Timeline are sorted 📈").to.exist;
      } else {
        const sorted = _.sortBy(dates);
        expect(dates, "Timeline are sorted 📈").to.deep.equal(sorted);
      }
    });
};

export const capitalizeTxt = (txt) => {
  return txt[0].toUpperCase() + txt.substr(1); //or if you want lowercase the rest txt.slice(1).toLowerCase();
};

export const getGraphText = (elements) => {
  elements.forEach((e) => {
    getElement(e).should((el) => {
      const paragraphs = Cypress.$(el).text();
      assert.isString(paragraphs, "val is string");
    });
  });
};

export const cleanArray = (actual) => {
  var newArray = new Array();
  for (var i = 0, j = actual.length; i < j; i++) {
    if (actual[i]) {
      newArray.push(actual[i]);
    }
  }
  return newArray;
};

export const insertValue = (value, nameFile) => {
  cy.writeFile(path + nameFile, JSON.stringify(value));
};

export const readFile = (nameFile) => {
  cy.readFile(path + nameFile).then((data) => {
    Cypress.env("commentId", data);
    cy.log("commentId", data);
  });
};

export const firstWordUpperCase = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
};

export const getPosition = (filterName) => {
  for (let i = 1; i <= 6; i++) {
    let textName = Cypress.$("thead th:nth-child(" + i + ")").text();
    if (textName == filterName) return cy.wrap(i).as($ColumPosition);
  }
};

export const isAscending = (arr) => {
  return arr.every(function (_, i) {
    return i == 0 || arr[i] >= arr[i - 1];
  });
};

export const isDescending = (arr) => {
  return arr.every(function (_, i) {
    return i == 0 || arr[i] <= arr[i - 1];
  });
};

export const stringIsAscending = (list) => {
  return list.every(function (_, i) {
    return (b, i, { [i - 1]: a }) => !i || a <= b;
  });
};

export const stringIsDescending = (list) => {
  return list.every(function (_, i) {
    return (b, i, { [i - 1]: a }) => !i || a >= b;
  });
};

export const disapperElement = (webElement) => {
  getElement(webElement, { timeout: 50000 }).should("not.be.visible");
};

export const elementSplit = (el, splitCommand, pos, bol) => {
  return bol
    ? Cypress.$(el).text().trim().split(splitCommand)[pos]
    : Cypress.$(el).text().split(splitCommand)[pos];
};

export const checkAStringElementInAnArray = (locator, split) => {
  getElement(locator).each(($) => {
    const texts = split
      ? $.map((i, el) => Cypress.$(el).text().split(" - ")[0].trim())
      : $.map((i, el) => Cypress.$(el).text().trim());
    const paragraphs = texts.get();
    if (paragraphs != "N/A") {
      getElement("@surnameList").should((response) => {
        expect(response).to.include.members(paragraphs);
      });
    }
  });
};

export const randomNumber = (min, max) => {
  const number = Math.floor(Math.random() * (parseInt(max) - min)) + min;
  return number;
};

export const changeWebElementToText = (
  $,
  splitCommand,
  pos,
  bolSplit,
  bolTrim,
) => {
  const texts = $.map((i, el) =>
    bolSplit
      ? elementSplit(el, splitCommand, pos, bolTrim)
      : Cypress.$(el).text(),
  );
  return texts.get();
};

export const getValidationResult = (resultList, information) => {
  information.split(",").forEach((i) => {
    if (Array.isArray(resultList)) {
      getExpectResult(resultList[0], i);
    } else {
      getExpectResult(resultList, i);
    }
  });
  Object.entries(resultList).forEach(([key, value]) => {
    validationWhenIsNotNullOrUndefined(value);
    validationWhenIsNotNullOrUndefined(key);
  });
};

export const getExpectResult = (resultList, element) => {
  expect(resultList).to.include.keys(element);
  validationWhenIsNotNullOrUndefined(element);
};

export const validationWhenIsNotNullOrUndefined = (element) => {
  expect(element).not.to.be.oneOf([undefined, NaN]);
};

export const validationWhenArrayIsNotEmpty = (array) => {
  expect(array).that.is.not.empty;
};

export const validateTitleFromListOption = (options, webLocator) => {
  options.split(",").forEach((opt) => {
    getElement(webLocator).should(($) => {
      let array = Cypress._.map(Cypress.$.makeArray($), "innerText");
      let text = array.toString();
      expect(text).to.include(opt);
    });
  });
};

export const getColorIcon = (color) => {
  let array = [];
  array.push(getElementSplitted(color, "background-color: ", 1, ";", 0));
  array.push(getElementSplitted(color, "border-color: ", 1, ";", 0));
  return array;
};

export const getTypeIndicatorValue = (indicator) => {
  getElement("@webValue")
    .then(cy.log)
    .then((value) => {
      getElement("@webColor")
        .then(cy.log)
        .then((webColors) => {
          let colors = getColorIcon(webColors);

          let values = value.split("%")[0];
          let typeIndicator = getTypeIndicatorValue(values);
          let valuesIndicator = indicator[typeIndicator];

          expect(valuesIndicator.color[0]).equal(colors[0]);
          expect(valuesIndicator.color[1]).equal(colors[1]);
          expect(parseFloat(values)).to.be.gte(valuesIndicator.value[1]);
          expect(parseFloat(values)).to.be.lte(valuesIndicator.value[0]);
        });
    });
};

export const getWebValueText = (valueLocator, name) => {
  getElement(valueLocator).invoke("text").then(cy.log).as(name);
};

export const getWebColorAttrStyle = (colorLocator, name) => {
  getElement(colorLocator).invoke("attr", "style").then(cy.log).as(name);
};

export const dropDownSelect = (filterOptionLocator, dropDownSelect, option) => {
  getElement(filterOptionLocator).click();
  checkElement(dropDownSelect, 3000);
  getElement(dropDownSelect).select(option).should("have.value", option);
};

export const removeSpaceBeginningAndEndString = (string) => {
  return string.trimEnd().trimStart();
};

export const dynamicDropdownSelect = (locator, option) => {
  getElement(locator)
    .type(option)
    .each(($el) => {
      if ($el.text() == option) {
        $el.click();
      }
    });

  getElement(locator).should("have.value", option);
};

export const selectDropDownOption = (dropDownLocator, option) => {
  getElement(dropDownLocator).select(option).should("have.value", option);
};

export const selectRadioButton2 = (radioButtonLocator, radioButtonName) => {
  getElement(radioButtonLocator)
    .find("label")
    .each(($element) => {
      if ($element.text().includes(radioButtonName)) {
        cy.wrap($element).click();
        return false;
      }
    });
};

export const selectRadioButton = (radioButtonLocator, radioButtonName) => {
  let position = filterRadioButtonPosition[radioButtonName];

  cy.get(
    ".radio-buttons-container mat-radio-button:nth-child(" + position + ")",
  ).click();
};

export const checkRadioButtonSelected = (
  radioButtonLocator,
  radioButtonName,
) => {
  getElement(radioButtonLocator)
    .find("label")
    .contains(radioButtonName)
    .parent("div")
    .parent("mat-radio-button")
    .should(($) => {
      const className = $.map((i, el) => Cypress.$(el).attr("class"));
      const $element = className.get();
      expect($element.toString()).that.contains("mat-mdc-radio-checked");
    });
};

export const getArraySum = (array) => {
  let total = array.reduce((a, b) => a + b, 0);
  cy.wrap(total).as("filterApplyLabel");
};

export const getElementIsNotExitAndNull = (locator) => {
  getElement(locator).should("not.exist").and("to.be.null");
};

export const getElementExit = (locator) => {
  getElement(locator).should("not.exist");
}

export const getElementIsNotExit = (locator, time) => {
  cy.get(locator, { timeout: time }).should("not.exist");
};

export const getElementIsExitAndNotBeVisible = (locator, time) => {
  getElementIsNotExit(locator, time);
  cy.get(locator, { timeout: time }).should("be.visible");
};

export const getElementIsExitOrNot = (
  webLocator,
  includeKey,
  firstElement,
  secondElement,
) => {
  getElement(webLocator).then(($) => {
    const texts = $.map((i, el) => Cypress.$(el).attr("class"));
    const $element = texts.get()($element.includes(includeKey))
      ? checkElement(firstElement)
      : checkElement(secondElement);
    });
};

export const changeStaTusValue = (value) => {
  let NewValue;
  if (value == "bad") {
    NewValue = "good";
  } else if (value == "good") {
    NewValue = "bad";
  }
  return NewValue;
};

export const checkAttr = (locator, attribute, compareTo) => {
  getElement(locator)
  .should("be.visible")
    .and("have.attr", attribute, compareTo);
};

export const getList = (array) => {
  return array.map((e) => e.id);
};

export const validatedElementOfObject = (object, validateList) => {
  Object.keys(object).forEach((element) => {
    expect(validateList).to.include(element);
    expect(object).not.to.be.undefined;
  });
  Object.values(object).forEach((element) => {
    expect(element).to.not.be.oneOf([undefined, ""]);
  });
};

export const getAccommodateQueryBody = (body) => {
  if (!Array.isArray(body)) body = [body];
  return body;
};

export const replaceString = (string, newString) => {
  let name = string.replace("1", newString);
  return name;
};

export const waitScrappingResult = (requestName, statusCode, elements) => {
  cy.wait(requestName, 10000).should(({ request, response }) => {
    expect(response.statusCode).to.eq(statusCode);
    validateBodyRequest(getAccommodateQueryBody(response.body), elements);
  });
};

export const validateBodyRequest = (requestBodyResult, elements) => {
  requestBodyResult.forEach((n) => {
    for (let value of Object.keys(n)) {
      expect(elements).to.include(value);
    }
    for (let key of Object.values(n)) {
      validationWhenIsNotNullOrUndefined(key);
    }
  });
};

export const elementExists = (webLocator, selector) => {
  return cy.get(webLocator).then((body) => {
    return body.find(selector).length > 0;
  });
};

export const getWebElementIsExitOrNot = (webLocator, selector) => {
  elementExists(webLocator, selector).then((exists) => {
    if (exists) {
      return true;
    } else {
      return false;
    }
  });
};

export const getCountElement = (webLocators) => {
  return cy.get(webLocators).then((locator) => {
    return body.find(locator).length;
  });
};

export const getElementCount = (selector) => {
  return cy.get(selector).its('length');
};

export const getTextWebElement = (locator, name) => {
  cy.get(locator).invoke("text").as(name);
};

export const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");
  const milliseconds = String(date.getMilliseconds()).padStart(3, "0");
  
  // Formato compatible con PostgreSQL 'YYYY-MM-DD HH:mm:ss.SSS'
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}.${milliseconds}`;
};

export const generateDates = () => {
  const dates = [];
  const currentDate = new Date(); // Fecha actual
  const pastDate = new Date(currentDate); // Copiamos la fecha actual para restar 30 días
  pastDate.setDate(pastDate.getDate() - 15); // Fecha hace 30 días
  
  // Generar fechas cada dos días, con un máximo de 15 días (7 fechas en total)
  for (let i = 0; i <= 15; i += 2) {
    const newDate = new Date(pastDate); // Copiamos la fecha base
    newDate.setDate(pastDate.getDate() + i); // Sumamos 2 días en cada iteración
    dates.push(formatDate(newDate)); // Guardamos la fecha formateada
  }
  return dates;
};

export const dataBaseQuery = (result) => {
  const selectedElements = result.slice(0, 15);
  const elementsObject = selectedElements.map((row) => {
    return {
      cnpj: row.cnpj,
      name: row.name,
    };
  });

  console.log(elementsObject);
  return elementsObject;
};

export const formatDateDDmmmYYYY = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  // Formato compatible con PostgreSQL 'DD-YYYY-MM'
  return `${day}/${month}/${year}`;
};

export const setDeviceView = (device = "samsung-s10", userAgent = null) => {
  const isMobile = device === "samsung-s10"; // Define si es móvil basado en el dispositivo

  cy.viewport(device);
  Cypress.env("device", device);

  cy.window().then((win) => {
    const widthAssertion = isMobile
    ? expect(win.innerWidth).to.be.lessThan(800)
      : expect(win.innerWidth).to.be.greaterThan(800);

      widthAssertion;

      if (userAgent) {
        win.navigator.userAgent = userAgent;
    }
  });
  
  if (userAgent) {
    cy.intercept("*", (req) => {
      req.headers["User-Agent"] = userAgent;
    });
  }
};

export const setMobileDeviceView = () => {
  setDeviceView(
    "samsung-s10",
    "Mozilla/5.0 (Linux; Android 9; SM-N960F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.105 Mobile Safari/537.36",
  );
};

export const setDesktopDeviceView = () => {
  setDeviceView(
    "macbook-15",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.105 Safari/537.36",
  );
};

export const isMobile = () => {
  return Cypress.env("device") === "mobile" || Cypress.env("device") === "samsung-s10";
};

export const getDevice = () => {
  return (Cypress.env("device") === "mobile" || Cypress.env("device") === "samsung-s10" ) ? "mobile" : "desktop";
}

export const insertTokenIfNeccesarlly = (alterHeader, authenticated) => {
  if (authenticated == "true") {
    alterHeader["Authorization"] = Cypress.env("access_token");
  } else {
    alterHeader["Authorization"] = 1111;
  }
};


export const extractorElemment  = (locator , excludes, validator, color ) => {

  cy.get(locator) 
  .filter((index, el) => !el.className.includes(excludes)) // Filtra los elementos que NO tienen "cancel" en su clase
  .each((el) => {
    let selector = el.tagName.toLowerCase(); // Obtiene la etiqueta (ej. div, button)

    if (el.className) {
      const validClasses = el.className
        .split(' ')
        .filter((cls) => !cls.includes('cancel')) // Filtra las clases que NO contienen "cancel"
        .join('.');
        if (validClasses) {
        selector += `.${validClasses}`;
      }
    }

    cy.log(selector); // Muestra el selector generado
    selector.should("have.css", validator, color); 
  });

}


export const validateElementsByClassAndColor = (locator, cssType ,expectedColor) => {
  cy.get(locator).each((el) => {
    const element = Cypress.$(el); // Obtiene el elemento como jQuery
  
    const bgColor = element.css(cssType);

    expect(bgColor).to.eq(expectedColor);
  });
};

export const checkColorElement = (locator, validator, color) => {
  getElement(locator).should("have.css", validator, color); 
};

export const formaterDate = (isoDate) => {
  const date = new Date(isoDate);
  const day = date.toLocaleString("es-ES", { day: "2-digit" });
  const month = date.toLocaleString("es-ES", { month: "2-digit" });
  const year = date.getFullYear().toString().slice(-2); // Solo los últimos 2 dígitos

  return `${day}/${month}/${year}`;
};

export const getAuthToken = () => {
  return cy.fixture('access_tokens.json').then((data) => data);
};



///** Funciones para manejar botones en contenedores específicos **//
export const getButtonByTextInContainer = (containerSelector, buttonText) => {
  return cy.get(containerSelector).contains('button', buttonText);
};

export const shouldExistButton = (containerSelector, buttonText) => {
  getButtonByTextInContainer(containerSelector, buttonText).should('exist');
};

export const shouldHaveButtonColor = (containerSelector, buttonText, expectedColor, cssType) => {
  getButtonByTextInContainer(containerSelector, buttonText).then(($btn) => {
    const bgColor = Cypress.$($btn).css(cssType);
    expect(bgColor).to.eq(expectedColor);
  });
};

export const shouldContainButtonText = (containerSelector, buttonText, expectedText) => {
  getButtonByTextInContainer(containerSelector, buttonText).should('contain.text', expectedText);
};

// Hace clic en el botón
export const clickButton = (containerSelector, buttonText) => {
  getButtonByTextInContainer(containerSelector, buttonText).click();
};

export const getDateMinusDays = (isoDate, days) => {
  const date = new Date(isoDate);
  date.setDate(date.getDate() - days);

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
};

