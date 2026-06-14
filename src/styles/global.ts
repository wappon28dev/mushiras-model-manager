import type { GlobalStyleObject } from "@pandacss/dev";

export const globalCss: GlobalStyleObject = {
  "html, body": {
    "color": "ar26-onBackground",
    "bg": "ar26-primaryContainer",
    "& body": {
      bg: "ar26-background",
    },
    "fontFeatureSettings": "'palt'",
    "fontFamily": "sans",
    "scrollBehavior": "smooth",
    "scrollPaddingTop": "130px",

    "fontSize": {
      base: "large",
      mdDown: "md",
    },

    "_dark": {
      colorScheme: "dark",
    },

    // ref: https://ics.media/entry/240411/#%E3%81%BE%E3%81%A8%E3%82%81
    "overflowWrap": "anywhere",
    "wordBreak": "normal",
    "lineBreak": "strict",
    "textAutospace": "normal",
    // ref: https://ics.media/entry/250319/
    "textBoxTrim": "trim-both",
  },

  "pre, code": {
    fontFamily: "mono",
  },

  "ul, menu, dir": {
    display: "block",
    listStyleType: "disc",
    paddingLeft: "1.3rem",
  },
  "ol": {
    display: "block",
    listStyleType: "decimal",
    paddingLeft: "1.3rem",
  },
  "li": {
    display: "list-item",
  },
  "ul ul, ol ul": {
    listStyleType: "circle",
  },
  "ol ol ul, ol ul ul, ul ol ul, ul ul ul": {
    listStyleType: "square",
  },

  "table": {
    border: "1px solid",
    borderColor: "ar26-outline",
    borderRadius: "md",
    borderLeft: "none",
    borderRight: "none",
    th: {
      borderBottom: "2px solid",
      padding: "4",
    },
    td: {
      "border": "1px solid",
      "borderColor": "ar26-outline",
      "borderLeft": "none",
      "borderRight": "none",
      "padding": "4",

      "&:first-child": {
        verticalAlign: "top",
        fontWeight: "bold",
        bg: "ar26-primaryContainer",
      },
    },
  },
};
