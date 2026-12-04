import{t as e}from"./rolldown-runtime.Bi-D_2cA.mjs";import{At as t,Dt as n,Et as r,Ot as i,Tt as a,kt as o}from"./studio.CrPF7rJm.mjs";function s(e){let t=!1,n;return{get value(){return t||=(n=e(),!0),n}}}function c(e,t){return r.variable(...e.flatMap(e=>[`${e}-rgb`,e]),t)}function l(e,t){return`${e} > ${t}, ${e} > .ssr-variant > ${t}`}function u(){return a.current()===a.preview?M.value:j.value}function d(e,t){let n=a.current()===a.preview?M.value:j.value;for(let r of n)o(r,e,t)}var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{i(),f=`--studio-will-change-override`,p=`--studio-will-change-effect-override`,m=`--studio-will-change-filter-override`,h=`--overflow-clip-fallback`,g=`--one-if-corner-shape-supported`,_=[`[data-studio-component-type="DeprecatedRichText"] { cursor: inherit; }`,`
[data-studio-component-type="DeprecatedRichText"] .text-styles-preset-reset {
    --studio-font-family: Inter, Inter Placeholder, sans-serif;
    --studio-font-style: normal;
    --studio-font-weight: 500;
    --studio-text-color: #000;
    --studio-font-size: 16px;
    --studio-letter-spacing: 0;
    --studio-text-transform: none;
    --studio-text-decoration: none;
    --studio-line-height: 1.2em;
    --studio-text-alignment: start;
    --studio-font-open-type-features: normal;
    --font-variation-settings: normal;
}
`,`
[data-studio-component-type="DeprecatedRichText"] p,
[data-studio-component-type="DeprecatedRichText"] div,
[data-studio-component-type="DeprecatedRichText"] h1,
[data-studio-component-type="DeprecatedRichText"] h2,
[data-studio-component-type="DeprecatedRichText"] h3,
[data-studio-component-type="DeprecatedRichText"] h4,
[data-studio-component-type="DeprecatedRichText"] h5,
[data-studio-component-type="DeprecatedRichText"] h6 {
    margin: 0;
    padding: 0;
}
`,`
[data-studio-component-type="DeprecatedRichText"] p,
[data-studio-component-type="DeprecatedRichText"] div,
[data-studio-component-type="DeprecatedRichText"] h1,
[data-studio-component-type="DeprecatedRichText"] h2,
[data-studio-component-type="DeprecatedRichText"] h3,
[data-studio-component-type="DeprecatedRichText"] h4,
[data-studio-component-type="DeprecatedRichText"] h5,
[data-studio-component-type="DeprecatedRichText"] h6,
[data-studio-component-type="DeprecatedRichText"] li,
[data-studio-component-type="DeprecatedRichText"] ol,
[data-studio-component-type="DeprecatedRichText"] ul,
[data-studio-component-type="DeprecatedRichText"] span:not([data-text-fill]) {
    font-family: var(--studio-font-family, Inter, Inter Placeholder, sans-serif);
    font-style: var(--studio-font-style, normal);
    font-weight: var(--studio-font-weight, 400);
    color: var(--studio-text-color, #000);
    font-size: var(--studio-font-size, 16px);
    letter-spacing: var(--studio-letter-spacing, 0);
    text-transform: var(--studio-text-transform, none);
    text-decoration: var(--studio-text-decoration, none);
    line-height: var(--studio-line-height, 1.2em);
    text-align: var(--studio-text-alignment, start);
}
`,`
[data-studio-component-type="DeprecatedRichText"] p:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] div:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h1:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h2:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h3:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h4:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h5:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] h6:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] ol:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] ul:not(:first-child),
[data-studio-component-type="DeprecatedRichText"] .studio-image:not(:first-child) {
    margin-top: var(--studio-paragraph-spacing, 0);
}
`,`
[data-studio-component-type="DeprecatedRichText"] span[data-text-fill] {
    display: inline-block;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`,`
[data-studio-component-type="DeprecatedRichText"] a,
[data-studio-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {
    font-family: var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif));
    font-style: var(--studio-link-font-style, var(--studio-font-style, normal));
    font-weight: var(--studio-link-font-weight, var(--studio-font-weight, 400));
    color: var(--studio-link-text-color, var(--studio-text-color, #000));
    font-size: var(--studio-link-font-size, var(--studio-font-size, 16px));
    text-transform: var(--studio-link-text-transform, var(--studio-text-transform, none));
    text-decoration: var(--studio-link-text-decoration, var(--studio-text-decoration, none));
}
`,`
[data-studio-component-type="DeprecatedRichText"] a:hover,
[data-studio-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {
    font-family: var(--studio-link-hover-font-family, var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--studio-link-hover-font-style, var(--studio-link-font-style, var(--studio-font-style, normal)));
    font-weight: var(--studio-link-hover-font-weight, var(--studio-link-font-weight, var(--studio-font-weight, 400)));
    color: var(--studio-link-hover-text-color, var(--studio-link-text-color, var(--studio-text-color, #000)));
    font-size: var(--studio-link-hover-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px)));
    text-transform: var(--studio-link-hover-text-transform, var(--studio-link-text-transform, var(--studio-text-transform, none)));
    text-decoration: var(--studio-link-hover-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, none)));
}
`,`
[data-studio-component-type="DeprecatedRichText"] a[data-studio-page-link-current],
[data-studio-component-type="DeprecatedRichText"] a[data-studio-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--studio-link-current-font-family, var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--studio-link-current-font-style, var(--studio-link-font-style, var(--studio-font-style, normal)));
    font-weight: var(--studio-link-current-font-weight, var(--studio-link-font-weight, var(--studio-font-weight, 400)));
    color: var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-text-color, #000)));
    font-size: var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px)));
    text-transform: var(--studio-link-current-text-transform, var(--studio-link-text-transform, var(--studio-text-transform, none)));
    text-decoration: var(--studio-link-current-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, none)));
}
`,`
[data-studio-component-type="DeprecatedRichText"] a[data-studio-page-link-current]:hover,
[data-studio-component-type="DeprecatedRichText"] a[data-studio-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--studio-link-hover-font-family, var(--studio-link-current-font-family, var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif))));
    font-style: var(--studio-link-hover-font-style, var(--studio-link-current-font-style, var(--studio-link-font-style, var(--studio-font-style, normal))));
    font-weight: var(--studio-link-hover-font-weight, var(--studio-link-current-font-weight, var(--studio-link-font-weight, var(--studio-font-weight, 400))));
    color: var(--studio-link-hover-text-color, var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-text-color, #000))));
    font-size: var(--studio-link-hover-font-size, var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px))));
    text-transform: var(--studio-link-hover-text-transform, var(--studio-link-current-text-transform, var(--studio-link-text-transform, var(--studio-text-transform, none))));
    text-decoration: var(--studio-link-hover-text-decoration, var(--studio-link-current-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, none))));
}
`,`
[data-studio-component-type="DeprecatedRichText"] strong {
    font-weight: bolder;
}
`,`
[data-studio-component-type="DeprecatedRichText"] em {
    font-style: italic;
}
`,`
[data-studio-component-type="DeprecatedRichText"] .studio-image {
    display: block;
    max-width: 100%;
    height: auto;
}
`,`
[data-studio-component-type="DeprecatedRichText"] ul,
[data-studio-component-type="DeprecatedRichText"] ol {
    display: table;
    width: 100%;
    padding-left: 0;
    margin: 0;
}
`,`
[data-studio-component-type="DeprecatedRichText"] li {
    display: table-row;
    counter-increment: list-item;
    list-style: none;
}
`,`
[data-studio-component-type="DeprecatedRichText"] ol > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: counter(list-item) ".";
    white-space: nowrap;
}
`,`
[data-studio-component-type="DeprecatedRichText"] ul > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: "•";
}
`],v={display:`inline-block`},y=`--studio-text-fill-shadow`,b=`--studio-text-fill-text-shadow`,x={display:`block`},S=[`
        [data-studio-component-type="RichTextContainer"] {
            display: ${n.display};
            flex-direction: ${n.flexDirection};
            justify-content: ${n.justifyContent};
            outline: none;
            flex-shrink: 0;
            /* Stops the variables of an outer text layer from reaching the gradient text fills of
               a text layer nested in it that doesn't set its own. */
            ${y}: initial;
            ${b}: initial;
        }
    `,`
        p.studio-text,
        div.studio-text,
        figure.studio-text,
        h1.studio-text,
        h2.studio-text,
        h3.studio-text,
        h4.studio-text,
        h5.studio-text,
        h6.studio-text,
        ol.studio-text,
        ul.studio-text {
            margin: 0;
            padding: 0;
        }
    `,`
        p.studio-text,
        div.studio-text,
        h1.studio-text,
        h2.studio-text,
        h3.studio-text,
        h4.studio-text,
        h5.studio-text,
        h6.studio-text,
        li.studio-text,
        ol.studio-text,
        ul.studio-text,
        mark.studio-text,
        span.studio-text:not([data-text-fill]) {
            font-family: var(--studio-font-family-preview, var(--studio-blockquote-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--studio-font-style-preview, var(--studio-blockquote-font-style, var(--studio-font-style, normal)));
            font-weight: var(--studio-font-weight-preview, var(--studio-blockquote-font-weight, var(--studio-font-weight, 400)));
            color: var(--studio-blockquote-text-color, var(--studio-text-color, #000));
            font-size: calc(var(--studio-blockquote-font-size, var(--studio-font-size, 16px)) * var(--studio-font-size-scale, 1));
            letter-spacing: var(--studio-blockquote-letter-spacing, var(--studio-letter-spacing, 0));
            text-transform: var(--studio-blockquote-text-transform, var(--studio-text-transform, none));
            text-decoration-line: var(--studio-blockquote-text-decoration, var(--studio-text-decoration, initial));
            text-decoration-style: var(--studio-blockquote-text-decoration-style, var(--studio-text-decoration-style, initial));
            text-decoration-color: var(--studio-blockquote-text-decoration-color, var(--studio-text-decoration-color, initial));
            text-decoration-thickness: var(--studio-blockquote-text-decoration-thickness, var(--studio-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--studio-blockquote-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink, initial));
            text-underline-offset: var(--studio-blockquote-text-decoration-offset, var(--studio-text-decoration-offset, initial));
            line-height: var(--studio-blockquote-line-height, var(--studio-line-height, 1.2em));
            text-align: var(--studio-blockquote-text-alignment, var(--studio-text-alignment, start));
            -webkit-text-stroke-width: var(--studio-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--studio-text-stroke-color, initial);
            -moz-font-feature-settings: var(--studio-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--studio-font-open-type-features, initial);
            font-feature-settings: var(--studio-font-open-type-features, initial);
            font-variation-settings: var(--studio-font-variation-axes-preview, var(--studio-font-variation-axes, normal));
            text-wrap: var(--studio-text-wrap-override, var(--studio-text-wrap));
        }
    `,`
        mark.studio-text,
        p.studio-text,
        div.studio-text,
        h1.studio-text,
        h2.studio-text,
        h3.studio-text,
        h4.studio-text,
        h5.studio-text,
        h6.studio-text,
        li.studio-text,
        ol.studio-text,
        ul.studio-text {
            background-color: var(--studio-blockquote-text-background-color, var(--studio-text-background-color, initial));
            border-radius: var(--studio-blockquote-text-background-radius, var(--studio-text-background-radius, initial));
            corner-shape: var(--studio-blockquote-text-background-corner-shape, var(--studio-text-background-corner-shape, initial));
            padding: var(--studio-blockquote-text-background-padding, var(--studio-text-background-padding, initial));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            p.studio-text,
            div.studio-text,
            h1.studio-text,
            h2.studio-text,
            h3.studio-text,
            h4.studio-text,
            h5.studio-text,
            h6.studio-text,
            li.studio-text,
            ol.studio-text,
            ul.studio-text,
            span.studio-text:not([data-text-fill]) {
                color: ${c([`--studio-blockquote-text-color`,`--studio-text-color`],`#000`)};
                -webkit-text-stroke-color: ${c([`--studio-text-stroke-color`],`initial`)};
            }

            mark.studio-text {
                background-color: ${c([`--studio-blockquote-text-background-color`,`--studio-text-background-color`],`initial`)};
            }
        }
    `,`
        .studio-fit-text .studio-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `,`
        strong.studio-text {
            font-family: var(--studio-blockquote-font-family-bold, var(--studio-font-family-bold));
            font-style: var(--studio-blockquote-font-style-bold, var(--studio-font-style-bold));
            font-weight: var(--studio-blockquote-font-weight-bold, var(--studio-font-weight-bold, bolder));
            font-variation-settings: var(--studio-blockquote-font-variation-axes-bold, var(--studio-font-variation-axes-bold));
        }
    `,`
        em.studio-text {
            font-family: var(--studio-blockquote-font-family-italic, var(--studio-font-family-italic));
            font-style: var(--studio-blockquote-font-style-italic, var(--studio-font-style-italic, italic));
            font-weight: var(--studio-blockquote-font-weight-italic, var(--studio-font-weight-italic));
            font-variation-settings: var(--studio-blockquote-font-variation-axes-italic, var(--studio-font-variation-axes-italic));
        }
    `,`
        em.studio-text > strong.studio-text {
            font-family: var(--studio-blockquote-font-family-bold-italic, var(--studio-font-family-bold-italic));
            font-style: var(--studio-blockquote-font-style-bold-italic, var(--studio-font-style-bold-italic, italic));
            font-weight: var(--studio-blockquote-font-weight-bold-italic, var(--studio-font-weight-bold-italic, bolder));
            font-variation-settings: var(--studio-blockquote-font-variation-axes-bold-italic, var(--studio-font-variation-axes-bold-italic));
        }
    `,`
        p.studio-text:not(:first-child),
        div.studio-text:not(:first-child),
        h1.studio-text:not(:first-child),
        h2.studio-text:not(:first-child),
        h3.studio-text:not(:first-child),
        h4.studio-text:not(:first-child),
        h5.studio-text:not(:first-child),
        h6.studio-text:not(:first-child),
        ol.studio-text:not(:first-child),
        ul.studio-text:not(:first-child),
        blockquote.studio-text:not(:first-child),
        table.studio-text:not(:first-child),
        figure.studio-text:not(:first-child),
        .studio-image.studio-text:not(:first-child) {
            margin-top: var(--studio-blockquote-paragraph-spacing, var(--studio-paragraph-spacing, 0));
        }
    `,`
        li.studio-text > ul.studio-text:nth-child(2),
        li.studio-text > ol.studio-text:nth-child(2) {
            margin-top: 0;
        }
    `,`
        .studio-text[data-text-fill] {
            display: ${v.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--studio-blockquote-line-height, var(--studio-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--studio-blockquote-line-height, var(--studio-line-height, 1.3em))) / -2));
            /* An inherited text-shadow would paint on top of the gradient, so layers with shadows
               set these variables to render them as a filter here. Without the variables the
               text-shadow declaration is invalid and keeps inheriting. */
            text-shadow: var(${b});
            filter: var(${y}, initial);
        }
    `,`
        code.studio-text,
        code.studio-text span.studio-text:not([data-text-fill]) {
            font-family: var(--studio-code-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--studio-blockquote-font-style, var(--studio-code-font-style, var(--studio-font-style, normal)));
            font-weight: var(--studio-blockquote-font-weight, var(--studio-code-font-weight, var(--studio-font-weight, 400)));
            color: var(--studio-blockquote-text-color, var(--studio-code-text-color, var(--studio-text-color, #000)));
            font-size: calc(var(--studio-blockquote-font-size, var(--studio-font-size, 16px)) * var(--studio-font-size-scale, 1));
            letter-spacing: var(--studio-blockquote-letter-spacing, var(--studio-letter-spacing, 0));
            line-height: var(--studio-blockquote-line-height, var(--studio-line-height, 1.2em));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.studio-text,
            code.studio-text span.studio-text:not([data-text-fill]) {
                color: ${c([`--studio-blockquote-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
            }
        }
    `,`
        blockquote.studio-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `,`
        a.studio-text,
        a.studio-text span.studio-text:not([data-text-fill]),
        span.studio-text[data-nested-link],
        span.studio-text[data-nested-link] span.studio-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--studio-font-family-preview, var(--studio-link-font-family, var(--studio-blockquote-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--studio-font-style-preview, var(--studio-link-font-style, var(--studio-blockquote-font-style, var(--studio-font-style, normal))));
            font-weight: var(--studio-font-weight-preview, var(--studio-link-font-weight, var(--studio-blockquote-font-weight, var(--studio-font-weight, 400))));
            font-size: calc(var(--studio-blockquote-font-size, var(--studio-font-size, 16px)) * var(--studio-font-size-scale, 1));
            text-transform: var(--studio-link-text-transform, var(--studio-blockquote-text-transform, var(--studio-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--studio-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--studio-link-text-background-radius, initial);
            corner-shape: var(--studio-link-text-background-corner-shape, initial);
            padding: var(--studio-link-text-background-padding, initial);
        }
    `,`
        a.studio-text,
        span.studio-text[data-nested-link] {
            color: var(--studio-link-text-color, var(--studio-blockquote-text-color, var(--studio-text-color, #000)));
            text-decoration-line: var(--studio-link-text-decoration, var(--studio-blockquote-text-decoration, var(--studio-text-decoration, initial)));
            text-decoration-style: var(--studio-link-text-decoration-style, var(--studio-blockquote-text-decoration-style, var(--studio-text-decoration-style, initial)));
            text-decoration-color: var(--studio-link-text-decoration-color, var(--studio-blockquote-text-decoration-color, var(--studio-text-decoration-color, initial)));
            text-decoration-thickness: var(--studio-link-text-decoration-thickness, var(--studio-blockquote-text-decoration-thickness, var(--studio-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--studio-link-text-decoration-skip-ink, var(--studio-blockquote-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--studio-link-text-decoration-offset, var(--studio-blockquote-text-decoration-offset, var(--studio-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--studio-link-text-background-color, initial);
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.studio-text,
            span.studio-text[data-nested-link] {
                color: ${c([`--studio-link-text-color`,`--studio-blockquote-text-color`,`--studio-text-color`],`#000`)};
                background-color: ${c([`--studio-link-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--studio-link-text-decoration-color`,`--studio-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
    code.studio-text a.studio-text,
    code.studio-text a.studio-text span.studio-text:not([data-text-fill]),
    code.studio-text span.studio-text[data-nested-link],
    code.studio-text span.studio-text[data-nested-link] span.studio-text:not([data-text-fill]) {
        font-family: var(--studio-code-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--studio-blockquote-font-style, var(--studio-code-font-style, var(--studio-font-style, normal)));
        font-weight: var(--studio-blockquote-font-weight, var(--studio-code-font-weight, var(--studio-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--studio-blockquote-font-size, var(--studio-font-size, 16px)) * var(--studio-font-size-scale, 1));
    }
`,`
    code.studio-text a.studio-text,
    code.studio-text span.studio-text[data-nested-link] {
        color: var(--studio-link-text-color, var(--studio-blockquote-text-color, var(--studio-code-text-color, var(--studio-text-color, #000))));
    }
`,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.studio-text a.studio-text,
        code.studio-text a.studio-text span.studio-text:not([data-text-fill]),
        code.studio-text span.studio-text[data-nested-link],
        code.studio-text span.studio-text[data-nested-link] span.studio-text:not([data-text-fill]) {
            color: ${c([`--studio-link-text-color`,`--studio-blockquote-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
        }
    }
`,`
        /* Linked images keep the radius and padding of their image style. */
        a.studio-text:where(:not(.studio-image)):hover,
        a.studio-text:hover span.studio-text:not([data-text-fill]),
        span.studio-text[data-nested-link]:hover,
        span.studio-text[data-nested-link]:hover span.studio-text:not([data-text-fill]) {
            font-family: var(--studio-font-family-preview, var(--studio-link-hover-font-family, var(--studio-link-font-family, var(--studio-blockquote-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--studio-font-style-preview, var(--studio-link-hover-font-style, var(--studio-link-font-style, var(--studio-blockquote-font-style, var(--studio-font-style, normal)))));
            font-weight: var(--studio-font-weight-preview, var(--studio-link-hover-font-weight, var(--studio-link-font-weight, var(--studio-blockquote-font-weight, var(--studio-font-weight, 400)))));
            font-size: calc(var(--studio-link-hover-font-size, var(--studio-blockquote-font-size, var(--studio-font-size, 16px))) * var(--studio-font-size-scale, 1));
            text-transform: var(--studio-link-hover-text-transform, var(--studio-link-text-transform, var(--studio-blockquote-text-transform, var(--studio-text-transform, none))));
            border-radius: var(--studio-link-hover-text-background-radius, var(--studio-link-text-background-radius, var(--studio-text-background-radius, initial)));
            corner-shape: var(--studio-link-hover-text-background-corner-shape, var(--studio-link-text-background-corner-shape, var(--studio-text-background-corner-shape, initial)));
            padding: var(--studio-link-hover-text-background-padding, var(--studio-link-text-background-padding, var(--studio-text-background-padding, initial)));
        }
    `,`
        a.studio-text:hover,
        span.studio-text[data-nested-link]:hover {
            color: var(--studio-link-hover-text-color, var(--studio-link-text-color, var(--studio-blockquote-text-color, var(--studio-text-color, #000))));
            text-decoration-line: var(--studio-link-hover-text-decoration, var(--studio-link-text-decoration, var(--studio-blockquote-text-decoration, var(--studio-text-decoration, initial))));
            text-decoration-style: var(--studio-link-hover-text-decoration-style, var(--studio-link-text-decoration-style, var(--studio-blockquote-text-decoration-style, var(--studio-text-decoration-style, initial))));
            text-decoration-color: var(--studio-link-hover-text-decoration-color, var(--studio-link-text-decoration-color, var(--studio-blockquote-text-decoration-color, var(--studio-text-decoration-color, initial))));
            text-decoration-thickness: var(--studio-link-hover-text-decoration-thickness, var(--studio-link-text-decoration-thickness, var(--studio-blockquote-text-decoration-thickness, var(--studio-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--studio-link-hover-text-decoration-skip-ink, var(--studio-link-text-decoration-skip-ink, var(--studio-blockquote-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--studio-link-hover-text-decoration-offset, var(--studio-link-text-decoration-offset, var(--studio-blockquote-text-decoration-offset, var(--studio-text-decoration-offset, initial))));
            background-color: var(--studio-link-hover-text-background-color, var(--studio-link-text-background-color, var(--studio-text-background-color, initial)));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        a.studio-text:hover,
        span.studio-text[data-nested-link]:hover {
            color: ${c([`--studio-link-hover-text-color`,`--studio-link-text-color`,`--studio-blockquote-text-color`,`--studio-text-color`],`#000`)};
            background-color: ${c([`--studio-link-hover-text-background-color`,`--studio-link-text-background-color`,`--studio-text-background-color`],`initial`)};
            text-decoration-color: ${c([`--studio-link-hover-text-decoration-color`,`--studio-link-text-decoration-color`,`--studio-text-decoration-color`],`currentcolor`)};
        }
    }
    `,`
        code.studio-text a.studio-text:hover,
        code.studio-text span.studio-text[data-nested-link]:hover {
            color: var(--studio-link-hover-text-color, var(--studio-link-text-color, var(--studio-blockquote-text-color, var(--studio-code-text-color, var(--studio-text-color, #000)))));
        }
    `,`
    @supports not (color: color(display-p3 1 1 1)) {
        code.studio-text a.studio-text:hover,
        code.studio-text span.studio-text[data-nested-link]:hover {
            color: ${c([`--studio-link-hover-text-color`,`--studio-link-text-color`,`--studio-blockquote-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
        }
    }
   `,`
        a.studio-text:where(:not(.studio-image))[data-studio-page-link-current],
        a.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]),
        span.studio-text[data-studio-page-link-current],
        span.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]) {
            font-family: var(--studio-font-family-preview, var(--studio-link-current-font-family, var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--studio-font-style-preview, var(--studio-link-current-font-style, var(--studio-link-font-style, var(--studio-font-style, normal))));
            font-weight: var(--studio-font-weight-preview, var(--studio-link-current-font-weight, var(--studio-link-font-weight, var(--studio-font-weight, 400))));
            font-size: calc(var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px))) * var(--studio-font-size-scale, 1));
            text-transform: var(--studio-link-current-text-transform, var(--studio-link-text-transform, var(--studio-text-transform, none)));
            border-radius: var(--studio-link-current-text-background-radius, var(--studio-link-text-background-radius, initial));
            corner-shape: var(--studio-link-current-text-background-corner-shape, var(--studio-link-text-background-corner-shape, initial));
            padding: var(--studio-link-current-text-background-padding, var(--studio-link-text-background-padding, initial));
        }
    `,`
        a.studio-text[data-studio-page-link-current],
        span.studio-text[data-studio-page-link-current] {
            color: var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-text-color, #000)));
            text-decoration-line: var(--studio-link-current-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, initial)));
            text-decoration-style: var(--studio-link-current-text-decoration-style, var(--studio-link-text-decoration-style, var(--studio-text-decoration-style, initial)));
            text-decoration-color: var(--studio-link-current-text-decoration-color, var(--studio-link-text-decoration-color, var(--studio-text-decoration-color, initial)));
            text-decoration-thickness: var(--studio-link-current-text-decoration-thickness, var(--studio-link-text-decoration-thickness, var(--studio-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--studio-link-current-text-decoration-skip-ink, var(--studio-link-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--studio-link-current-text-decoration-offset, var(--studio-link-text-decoration-offset, var(--studio-text-decoration-offset, initial)));
            background-color: var(--studio-link-current-text-background-color, var(--studio-link-text-background-color, var(--studio-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.studio-text[data-studio-page-link-current],
            span.studio-text[data-studio-page-link-current]{
                color: ${c([`--studio-link-current-text-color`,`--studio-link-text-color`,`--studio-text-color`],`#000`)};
                background-color: ${c([`--studio-link-current-text-background-color`,`--studio-link-text-background-color`,`--studio-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--studio-link-current-text-decoration-color`,`--studio-link-text-decoration-color`,`--studio-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
        code.studio-text a.studio-text[data-studio-page-link-current],
        code.studio-text a.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]),
        code.studio-text span.studio-text[data-studio-page-link-current],
        code.studio-text span.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]) {
            font-family: var(--studio-code-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--studio-code-font-style, var(--studio-font-style, normal));
            font-weight: var(--studio-code-font-weight, var(--studio-font-weight, 400));
            color: inherit;
            font-size: calc(var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px))) * var(--studio-font-size-scale, 1));
        }
    `,`
        code.studio-text a.studio-text[data-studio-page-link-current],
        code.studio-text span.studio-text[data-studio-page-link-current] {
            color: var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-code-text-color, var(--studio-text-color, #000))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.studio-text a.studio-text[data-studio-page-link-current],
            code.studio-text a.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]),
            code.studio-text span.studio-text[data-studio-page-link-current],
            code.studio-text span.studio-text[data-studio-page-link-current] span.studio-text:not([data-text-fill]) {
                color: ${c([`--studio-link-current-text-color`,`--studio-link-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
                background-color: ${c([`--studio-link-current-text-background-color`,`--studio-link-text-background-color`,`--studio-text-background-color`],`initial`)};
            }
        }
    `,`
        a.studio-text:where(:not(.studio-image))[data-studio-page-link-current]:hover,
        a.studio-text[data-studio-page-link-current]:hover span.studio-text:not([data-text-fill]),
        span.studio-text[data-studio-page-link-current]:hover,
        span.studio-text[data-studio-page-link-current]:hover span.studio-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--studio-font-family-preview, var(--studio-link-hover-font-family, var(--studio-link-current-font-family, var(--studio-link-font-family, var(--studio-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--studio-font-style-preview, var(--studio-link-hover-font-style, var(--studio-link-current-font-style, var(--studio-link-font-style, var(--studio-font-style, normal)))));
            font-weight: var(--studio-font-weight-preview, var(--studio-link-hover-font-weight, var(--studio-link-current-font-weight, var(--studio-link-font-weight, var(--studio-font-weight, 400)))));
            font-size: calc(var(--studio-link-hover-font-size, var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size, 16px)))) * var(--studio-font-size-scale, 1));
            text-transform: var(--studio-link-hover-text-transform, var(--studio-link-current-text-transform, var(--studio-link-text-transform, var(--studio-text-transform, none))));
            border-radius: var(--studio-link-hover-text-background-radius, var(--studio-link-current-text-background-radius, var(--studio-link-text-background-radius, initial)));
            corner-shape: var(--studio-link-hover-text-background-corner-shape, var(--studio-link-current-text-background-corner-shape, var(--studio-link-text-background-corner-shape, initial)));
            padding: var(--studio-link-hover-text-background-padding, var(--studio-link-current-text-background-padding, var(--studio-link-text-background-padding, initial)));
        }
    `,`
        a.studio-text[data-studio-page-link-current]:hover,
        span.studio-text[data-studio-page-link-current]:hover {
            color: var(--studio-link-hover-text-color, var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-text-color, #000))));
            text-decoration-line: var(--studio-link-hover-text-decoration, var(--studio-link-current-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, initial))));
            text-decoration-style: var(--studio-link-hover-text-decoration-style, var(--studio-link-current-text-decoration-style, var(--studio-link-text-decoration-style, var(--studio-text-decoration-style, initial))));
            text-decoration-color: var(--studio-link-hover-text-decoration-color, var(--studio-link-current-text-decoration-color, var(--studio-link-text-decoration-color, var(--studio-text-decoration-color, initial))));
            text-decoration-thickness: var(--studio-link-hover-text-decoration-thickness, var(--studio-link-current-text-decoration-thickness, var(--studio-link-text-decoration-thickness, var(--studio-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--studio-link-hover-text-decoration-skip-ink, var(--studio-link-current-text-decoration-skip-ink, var(--studio-link-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--studio-link-hover-text-decoration-offset, var(--studio-link-current-text-decoration-offset, var(--studio-link-text-decoration-offset, var(--studio-text-decoration-offset, initial))));
            background-color: var(--studio-link-hover-text-background-color, var(--studio-link-current-text-background-color, var(--studio-link-text-background-color, initial)));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            a.studio-text[data-studio-page-link-current]:hover,
            span.studio-text[data-studio-page-link-current]:hover {
                color: ${c([`--studio-link-hover-text-color`,`--studio-link-current-text-color`,`--studio-link-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
                background-color: ${c([`--studio-link-hover-text-background-color`,`--studio-link-current-text-background-color`,`--studio-link-text-background-color`],`initial`)};
                text-decoration-color: ${c([`--studio-link-hover-text-decoration-color`,`--studio-link-current-text-decoration-color`,`--studio-link-text-decoration-color`,`--studio-text-decoration-color`],`currentcolor`)};
            }
        }
    `,`
        code.studio-text a.studio-text[data-studio-page-link-current]:hover,
        code.studio-text span.studio-text[data-studio-page-link-current]:hover {
            color: var(--studio-link-hover-text-color, var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-code-text-color, var(--studio-text-color, #000)))));
        }
    `,`
        @supports not (color: color(display-p3 1 1 1)) {
            code.studio-text a.studio-text[data-studio-page-link-current]:hover,
            code.studio-text a.studio-text[data-studio-page-link-current]:hover span.studio-text:not([data-text-fill]),
            code.studio-text span.studio-text[data-studio-page-link-current]:hover,
            code.studio-text span.studio-text[data-studio-page-link-current]:hover span.studio-text:not([data-text-fill]) {
                color: ${c([`--studio-link-hover-text-color`,`--studio-link-current-text-color`,`--studio-link-text-color`,`--studio-code-text-color`,`--studio-text-color`],`#000`)};
                background-color: ${c([`--studio-link-hover-text-background-color`,`--studio-link-current-text-background-color`,`--studio-link-text-background-color`],`initial`)};
            }
        }
    `,`
        .studio-image.studio-text {
            display: ${x.display};
            max-width: 100%;
            height: auto;
        }
    `,`
        /* A linked image gets its image style on both the link and the image; only the image draws the border and shadow. */
        a.studio-image.studio-text {
            border: none;
            box-shadow: none;
        }
    `,`
        .text-styles-preset-reset.studio-text {
            --studio-font-family: Inter, Inter Placeholder, sans-serif;
            --studio-font-style: normal;
            --studio-font-weight: 500;
            --studio-text-color: #000;
            --studio-font-size: 16px;
            --studio-letter-spacing: 0;
            --studio-text-transform: none;
            --studio-text-decoration: none;
            --studio-text-decoration-style: none;
            --studio-text-decoration-color: none;
            --studio-text-decoration-thickness: none;
            --studio-text-decoration-skip-ink: none;
            --studio-text-decoration-offset: none;
            --studio-line-height: 1.2em;
            --studio-text-alignment: start;
            --studio-font-open-type-features: normal;
            --studio-text-background-color: initial;
            --studio-text-background-radius: initial;
            --studio-text-background-corner-shape: initial;
            --studio-text-background-padding: initial;
        }
    `,`
        ol.studio-text {
            --list-style-type: decimal;
        }
    `,`
        ul.studio-text,
        ol.studio-text {
            padding-inline-start: 0;
            position: relative;
        }
    `,`
        li.studio-text {
            counter-increment: list-item;
            list-style: "";
            padding-inline-start: 2ch;
        }
    `,`
        ol.studio-text > li.studio-text {
            padding-inline-start: calc(calc(var(${t}, 1) + 1) * 1ch);
        }
    `,`
        ol.studio-text > li.studio-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `,`
        ul.studio-text > li.studio-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `,`
        .studio-table-wrapper {
            overflow-x: auto;
        }
    `,`
        table.studio-text,
        .studio-table-wrapper table.studio-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `,`
        td.studio-text,
        th.studio-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `,`
        ${l(`.studio-text-module[data-width="fill"]`,`:first-child`)} {
            width: 100% !important;
        }
    `],C=`--text-truncation-display-inline-for-safari-16`,w=`--text-truncation-display-none-for-safari-16`,T=`--text-truncation-line-break-for-safari-16`,E=[`div.studio-text`,`p.studio-text`,`h1.studio-text`,`h2.studio-text`,`h3.studio-text`,`h4.studio-text`,`h5.studio-text`,`h6.studio-text`,`ol.studio-text`,`ul.studio-text`,`li.studio-text`,`blockquote.studio-text`,`.studio-text.studio-image`],D=`(background: -webkit-named-image(i))`,O=`(contain-intrinsic-size: inherit)`,k=[`@supports ${D} and (not ${O}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${E.join(`, `)} { display: var(${C}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${E.map(e=>`${e}::after`).join(`, `)} { content: var(${T}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .studio-text.studio-text-module,
        .studio-text.studio-table-wrapper { display: var(${w}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.studio-text[data-text-fill] { display: var(${C}, ${v.display}) }
    }`],A=e=>{let t=[`[data-studio-component-type="Text"] { cursor: inherit; }`,`[data-studio-component-text-autosized] * { white-space: pre; }`,`
[data-studio-component-type="Text"] > * {
    text-align: var(--studio-text-alignment, start);
}`,`
[data-studio-component-type="Text"] span span,
[data-studio-component-type="Text"] p span,
[data-studio-component-type="Text"] h1 span,
[data-studio-component-type="Text"] h2 span,
[data-studio-component-type="Text"] h3 span,
[data-studio-component-type="Text"] h4 span,
[data-studio-component-type="Text"] h5 span,
[data-studio-component-type="Text"] h6 span {
    display: block;
}`,`
[data-studio-component-type="Text"] span span span,
[data-studio-component-type="Text"] p span span,
[data-studio-component-type="Text"] h1 span span,
[data-studio-component-type="Text"] h2 span span,
[data-studio-component-type="Text"] h3 span span,
[data-studio-component-type="Text"] h4 span span,
[data-studio-component-type="Text"] h5 span span,
[data-studio-component-type="Text"] h6 span span {
    display: unset;
}`,`
[data-studio-component-type="Text"] div div span,
[data-studio-component-type="Text"] a div span,
[data-studio-component-type="Text"] span span span,
[data-studio-component-type="Text"] p span span,
[data-studio-component-type="Text"] h1 span span,
[data-studio-component-type="Text"] h2 span span,
[data-studio-component-type="Text"] h3 span span,
[data-studio-component-type="Text"] h4 span span,
[data-studio-component-type="Text"] h5 span span,
[data-studio-component-type="Text"] h6 span span,
[data-studio-component-type="Text"] a {
    font-family: var(--font-family);
    font-style: var(--font-style);
    font-weight: min(calc(var(--studio-font-weight-increase, 0) + var(--font-weight, 400)), 900);
    color: var(--text-color);
    letter-spacing: var(--letter-spacing);
    font-size: var(--font-size);
    text-transform: var(--text-transform);
    --text-decoration: var(--studio-text-decoration-style, solid) var(--studio-text-decoration, none) var(--studio-text-decoration-color, currentcolor) var(--studio-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--studio-text-decoration-skip-ink);
    --text-underline-offset: var(--studio-text-decoration-offset);
    line-height: var(--line-height);
}`,`
[data-studio-component-type="Text"] div div span,
[data-studio-component-type="Text"] a div span,
[data-studio-component-type="Text"] span span span,
[data-studio-component-type="Text"] p span span,
[data-studio-component-type="Text"] h1 span span,
[data-studio-component-type="Text"] h2 span span,
[data-studio-component-type="Text"] h3 span span,
[data-studio-component-type="Text"] h4 span span,
[data-studio-component-type="Text"] h5 span span,
[data-studio-component-type="Text"] h6 span span,
[data-studio-component-type="Text"] a {
    --font-family: var(--studio-font-family);
    --font-style: var(--studio-font-style);
    --font-weight: var(--studio-font-weight);
    --text-color: var(--studio-text-color);
    --letter-spacing: var(--studio-letter-spacing);
    --font-size: var(--studio-font-size);
    --text-transform: var(--studio-text-transform);
    --text-decoration: var(--studio-text-decoration-style, solid) var(--studio-text-decoration, none) var(--studio-text-decoration-color, currentcolor) var(--studio-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--studio-text-decoration-skip-ink);
    --text-underline-offset: var(--studio-text-decoration-offset);
    --line-height: var(--studio-line-height);
}`,`
[data-studio-component-type="Text"] a,
[data-studio-component-type="Text"] a div span,
[data-studio-component-type="Text"] a span span span,
[data-studio-component-type="Text"] a p span span,
[data-studio-component-type="Text"] a h1 span span,
[data-studio-component-type="Text"] a h2 span span,
[data-studio-component-type="Text"] a h3 span span,
[data-studio-component-type="Text"] a h4 span span,
[data-studio-component-type="Text"] a h5 span span,
[data-studio-component-type="Text"] a h6 span span {
    --font-family: var(--studio-link-font-family, var(--studio-font-family));
    --font-style: var(--studio-link-font-style, var(--studio-font-style));
    --font-weight: var(--studio-link-font-weight, var(--studio-font-weight));
    --text-color: var(--studio-link-text-color, var(--studio-text-color));
    --font-size: var(--studio-link-font-size, var(--studio-font-size));
    --text-transform: var(--studio-link-text-transform, var(--studio-text-transform));
    --text-decoration: var(--studio-link-text-decoration-style, var(--studio-text-decoration-style, solid)) var(--studio-link-text-decoration, var(--studio-text-decoration, none)) var(--studio-link-text-decoration-color, var(--studio-text-decoration-color, currentcolor)) var(--studio-link-text-decoration-thickness, var(--studio-text-decoration-thickness, auto));
    --text-decoration-skip-ink: var(--studio-link-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink));
    --text-underline-offset: var(--studio-link-text-decoration-offset, var(--studio-text-decoration-offset));
}`,`
[data-studio-component-type="Text"] a:hover,
[data-studio-component-type="Text"] a div span:hover,
[data-studio-component-type="Text"] a span span span:hover,
[data-studio-component-type="Text"] a p span span:hover,
[data-studio-component-type="Text"] a h1 span span:hover,
[data-studio-component-type="Text"] a h2 span span:hover,
[data-studio-component-type="Text"] a h3 span span:hover,
[data-studio-component-type="Text"] a h4 span span:hover,
[data-studio-component-type="Text"] a h5 span span:hover,
[data-studio-component-type="Text"] a h6 span span:hover {
    --font-family: var(--studio-link-hover-font-family, var(--studio-link-font-family, var(--studio-font-family)));
    --font-style: var(--studio-link-hover-font-style, var(--studio-link-font-style, var(--studio-font-style)));
    --font-weight: var(--studio-link-hover-font-weight, var(--studio-link-font-weight, var(--studio-font-weight)));
    --text-color: var(--studio-link-hover-text-color, var(--studio-link-text-color, var(--studio-text-color)));
    --font-size: var(--studio-link-hover-font-size, var(--studio-link-font-size, var(--studio-font-size)));
    --text-transform: var(--studio-link-hover-text-transform, var(--studio-link-text-transform, var(--studio-text-transform)));
    --text-decoration: var(--studio-link-hover-text-decoration-style, var(--studio-link-text-decoration-style, var(--studio-text-decoration-style, solid))) var(--studio-link-hover-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, none))) var(--studio-link-hover-text-decoration-color, var(--studio-link-text-decoration-color, var(--studio-text-decoration-color, currentcolor))) var(--studio-link-hover-text-decoration-thickness, var(--studio-link-text-decoration-thickness, var(--studio-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--studio-link-hover-text-decoration-skip-ink, var(--studio-link-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink)));
    --text-underline-offset: var(--studio-link-hover-text-decoration-offset, var(--studio-link-text-decoration-offset, var(--studio-text-decoration-offset)));
}`,`
[data-studio-component-type="Text"].isCurrent a,
[data-studio-component-type="Text"].isCurrent a div span,
[data-studio-component-type="Text"].isCurrent a span span span,
[data-studio-component-type="Text"].isCurrent a p span span,
[data-studio-component-type="Text"].isCurrent a h1 span span,
[data-studio-component-type="Text"].isCurrent a h2 span span,
[data-studio-component-type="Text"].isCurrent a h3 span span,
[data-studio-component-type="Text"].isCurrent a h4 span span,
[data-studio-component-type="Text"].isCurrent a h5 span span,
[data-studio-component-type="Text"].isCurrent a h6 span span {
    --font-family: var(--studio-link-current-font-family, var(--studio-link-font-family, var(--studio-font-family)));
    --font-style: var(--studio-link-current-font-style, var(--studio-link-font-style, var(--studio-font-style)));
    --font-weight: var(--studio-link-current-font-weight, var(--studio-link-font-weight, var(--studio-font-weight)));
    --text-color: var(--studio-link-current-text-color, var(--studio-link-text-color, var(--studio-text-color)));
    --font-size: var(--studio-link-current-font-size, var(--studio-link-font-size, var(--studio-font-size)));
    --text-transform: var(--studio-link-current-text-transform, var(--studio-link-text-transform, var(--studio-text-transform)));
    --text-decoration: var(--studio-link-current-text-decoration-style, var(--studio-link-text-decoration-style, var(--studio-text-decoration-style, solid))) var(--studio-link-current-text-decoration, var(--studio-link-text-decoration, var(--studio-text-decoration, none))) var(--studio-link-current-text-decoration-color, var(--studio-link-text-decoration-color, var(--studio-text-decoration-color, currentcolor))) var(--studio-link-current-text-decoration-thickness, var(--studio-link-text-decoration-thickness, var(--studio-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--studio-link-current-text-decoration-skip-ink, var(--studio-link-text-decoration-skip-ink, var(--studio-text-decoration-skip-ink)));
    --text-underline-offset: var(--studio-link-current-text-decoration-offset, var(--studio-link-text-decoration-offset, var(--studio-text-decoration-offset)));
}`],n=[`[data-studio-component-type="Scroll"]::-webkit-scrollbar { display: none; }`,`[data-studio-component-type="ScrollContentWrapper"] > * { position: relative; }`],r=[`[data-studio-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }`,`[data-studio-component-type="NativeScroll"] > * { position: relative; }`,`[data-studio-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }`,`[data-studio-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }`,`[data-studio-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }`,`[data-studio-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }`,`[data-studio-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }`,`[data-studio-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }`],i=[`[data-studio-cursor="pointer"] { cursor: pointer; }`,`[data-studio-cursor="grab"] { cursor: grab; }`,`[data-studio-cursor="grab"]:active { cursor: grabbing; }`],a=[`[data-studio-component-type="Frame"] *, [data-studio-component-type="Stack"] * { pointer-events: auto; }`,`[data-studio-generated] * { pointer-events: unset }`],o=[`[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`,`[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`,`[data-hide-scrollbars="true"] { scrollbar-width: none; }`],s=`(background: -webkit-named-image(i))`,c=e=>e?[`body { ${f}: none; }`,`@supports ${s} and (not (grid-template-rows: subgrid)) { body { ${f}: transform; } }`]:[`body { ${f}: none; ${p}: none; }`],l=e=>e?[`body { ${m}: none; }`,`@supports ${s} and (not (position-area: top right)) { body { ${m}: filter; } }`]:[`body { ${m}: none; }`],u=e=>e?a:[],d=`@supports (not (overflow: clip)) {
        :root { ${h}: hidden; }
    }`,v=`@supports (corner-shape: superellipse(2)) { :root { ${g}: 1 } }`;return[...c(e),...l(e),`[data-studio-component-type] { position: absolute; }`,...t,...S,..._,`
[data-studio-component-type="Stack"]:not([data-studio-generated]) > *,
[data-studio-component-type="Stack"]:not([data-studio-generated]) > [data-studio-component-type] {
    position: relative;
}`,`
NavigationContainer
[data-studio-component-type="NavigationContainer"] > *,
[data-studio-component-type="NavigationContainer"] > [data-studio-component-type] {
    position: relative;
}`,...n,...r,`[data-studio-component-type="PageContentWrapper"] > *, [data-studio-component-type="PageContentWrapper"] > [data-studio-component-type] { position: relative; }`,`[data-studio-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }`,`[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }`,...i,...u(e),`.svgContainer svg { display: block; }`,`[data-reset="button"] {
        border-width: 0;
        padding: 0;
        background: none;
}`,...o,d,`.studio-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }`,...k,v]},j=/* @__PURE__ */ s(()=>A(!1)),M=/* @__PURE__ */ s(()=>A(!0))})))()}N();export{M as combinedCSSRulesForPreview,u as getCombinedCSSRules,d as injectComponentCSSRulesWithSheet};
//# sourceMappingURL=chunk.Dn7cEAG-.H8TSEVAO.mjs.map