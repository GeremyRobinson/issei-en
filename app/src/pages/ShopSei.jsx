import LiveLocalTextClock from "../code/Workshop/Clock.tsx";
import { AddToCart as LiveAddToCart } from "../code/CartSystem.tsx";
import css from "./ShopSei.css?inline";

export default function ShopSei() {
  return (
    <>
      <style>{css}</style>
      <style>{":root body { background: var(--token-b1a6225c-ec6e-40cd-9498-8ca63330d65a, rgb(255, 255, 255)); }"}</style>
      <div className="s-k2KjY s-kCXb3 s-6Iytk s-XWeca s-bop55n" data-layout-template="true" style={{ "minHeight": "100vh", "width": "auto" }}>
        <div className="s-12dw9em" data-name="Nav">
          <div className="s-rbdyj1" data-name="Menu">
            <div className="s-184q9m1" data-name="Links">
              <div className="s-zi6ajr" data-name="1">
                <div className="ssr-variant hidden-e8phm7">
                  <div className="s-1chcl5o" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                    <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                      <a className="s-text s-styles-preset-10n40nu" data-styles-preset="ePAXbK_hF" href="/issei-en/react/">Information</a>
                    </p>
                  </div>
                </div>
                <div className="ssr-variant hidden-833fty hidden-bop55n">
                  <div className="s-1chcl5o" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                    <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                      <a className="s-text s-styles-preset-10n40nu" data-styles-preset="ePAXbK_hF" href="/issei-en/react/">Info</a>
                    </p>
                  </div>
                </div>
                <div className="s-cor5c1" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>,</p>
                </div>
              </div>
              <div className="s-i4eju5" data-name="2">
                <div className="s-qepn7e" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                    <a className="s-text s-styles-preset-10n40nu" data-styles-preset="ePAXbK_hF" href="/issei-en/react/index">Index</a>
                  </p>
                </div>
                <div className="s-847vwa" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>,</p>
                </div>
              </div>
              <div className="s-12ba0yg" data-name="3">
                <div className="s-156tuan" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                    <a className="s-text s-styles-preset-10n40nu" data-styles-preset="ePAXbK_hF" href="/issei-en/react/">Shop</a>
                  </p>
                </div>
                <div className="s-3krlnc" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>,</p>
                </div>
              </div>
              <div className="s-2vznq1" data-name="4">
                <div className="s-1pxvrjf" role="button" tabIndex="0" data-component-type="RichTextContainer" style={{ "cursor": "pointer", "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Cart</p>
                </div>
              </div>
            </div>
          </div>
          <div className="s-1772x6i" data-name="Logo">
            <div className="s-1alxivq" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
              <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                <a className="s-text s-styles-preset-vji9ku" data-styles-preset="vb_J6wDmC" href="/issei-en/react/">ISSEI—EN</a>
              </p>
            </div>
          </div>
          <div className="s-fcy6s5 hidden-e8phm7" data-name="Clock">
            <div className="s-1qsxuyt-container" data-code-component-plugin-id="84d4c1" data-name="Clock" name="Clock">
              <LiveLocalTextClock {...{"blendMode":"difference","borderRadius":0,"boxShadow":"","color":"var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))","font":{"fontFamily":"\"Trainer Grotesk Regular WIP 0010\", \"Trainer Grotesk Regular WIP 0010 Placeholder\", sans-serif","fontFeatureSettings":"normal","fontSize":"calc(var(--studio-root-font-size, 1rem) * 0.88)","fontStyle":"normal","fontWeight":400,"letterSpacing":"0em","lineHeight":"1.2em","textAlign":"center"},"horizontalAlign":"flex-start","padding":"0px","showGMT":true,"verticalAlign":"center"}} />
            </div>
          </div>
        </div>
        <style>{"html body { background: var(--token-b1a6225c-ec6e-40cd-9498-8ca63330d65a, rgb(255, 255, 255)); }"}</style>
        <div data-root="" className="s-apE2J s-m9N09 s-kCXb3 s-18y05rb" style={{ "minHeight": "100vh", "width": "auto", "display": "contents" }}>
          <div className="s-30gawl" data-name="Product">
            <div className="s-1yy9yww" data-name="Images">
              <div className="ssr-variant">
                <div className="s-26v79w" data-name="1">
                  <div style={{ "position": "absolute", "borderRadius": "inherit", "cornerShape": "inherit", "top": "0", "right": "0", "bottom": "0", "left": "0", "backgroundRepeat": "repeat", "backgroundPosition": "left top", "backgroundSize": "64px auto", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')" }} data-background-image-wrapper="true" />
                </div>
              </div>
              <div className="ssr-variant">
                <div className="s-1ft9rnq" data-name="2">
                  <div style={{ "position": "absolute", "borderRadius": "inherit", "cornerShape": "inherit", "top": "0", "right": "0", "bottom": "0", "left": "0", "backgroundRepeat": "repeat", "backgroundPosition": "left top", "backgroundSize": "64px auto", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')" }} data-background-image-wrapper="true" />
                </div>
              </div>
              <div className="ssr-variant">
                <div className="s-1opaaf8" data-name="3">
                  <div style={{ "position": "absolute", "borderRadius": "inherit", "cornerShape": "inherit", "top": "0", "right": "0", "bottom": "0", "left": "0", "backgroundRepeat": "repeat", "backgroundPosition": "left top", "backgroundSize": "64px auto", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')" }} data-background-image-wrapper="true" />
                </div>
              </div>
              <div className="ssr-variant">
                <div className="s-1drcz1j" data-name="4">
                  <div style={{ "position": "absolute", "borderRadius": "inherit", "cornerShape": "inherit", "top": "0", "right": "0", "bottom": "0", "left": "0", "backgroundRepeat": "repeat", "backgroundPosition": "left top", "backgroundSize": "64px auto", "backgroundImage": "url('data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22126%22 height=%22126%22><path id=%22a%22 d=%22M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z%22 fill=%22rgb(136, 136, 136, 0.2)%22 fill-rule=%22evenodd%22/></svg>')" }} data-background-image-wrapper="true" />
                </div>
              </div>
            </div>
            <div className="s-htha6r" data-name="Details">
              <div className="s-1ogdoes" data-name="Type">
                <div className="s-1bkluqg" data-name="Title" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <h1 className="s-text s-styles-preset-7y8m7x" data-styles-preset="ZyzSQaELt" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>0100, SEI</h1>
                </div>
                <div className="s-1tv12dj" data-name="Size" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>(100g)</p>
                </div>
              </div>
              <div className="s-emk09q" data-name="Price" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                <h1 className="s-text s-styles-preset-7y8m7x" data-styles-preset="ZyzSQaELt" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>$75.00</h1>
              </div>
              <div className="s-1bacatp" data-name="Description" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>
                  An umami—forward matcha with rich texture and depth, originating from Uji, Kyoto. Sei uses Ujihikari, a rare and highly prized single cultivar, grown reed shaded and hand-picked.
                </p>
              </div>
              <div className="s-ktnzij" data-name="Info">
                <div className="s-gbi5bm" data-name="Labels" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Region:</p>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Cultivar:</p>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Notes:</p>
                </div>
                <div className="s-pmjook" data-name="Value" data-component-type="RichTextContainer" style={{ "transform": "none" }}>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Uji, Kyoto</p>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>Ujihikari</p>
                  <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-alignment": "start", "--s-text-color": "var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))" }}>White chocolate, fresh cream, young spinach</p>
                </div>
              </div>
              <div className="s-ibms6l-container" data-name="Add To Cart" name="Add To Cart">
                <LiveAddToCart {...{"addedDuration":1.2,"addedLabel":"Added","buttonLabel":"Add To Cart","color":"var(--token-e4f9106e-7989-4872-8b79-4f8ee88339f9, rgb(255, 255, 255))","font":{"fontFamily":"\"Trainer Grotesk Regular WIP 0010\", \"Trainer Grotesk Regular WIP 0010 Placeholder\", sans-serif","fontSize":"calc(var(--studio-root-font-size, 1rem) * 0.88)","fontStyle":"normal","fontWeight":400,"letterSpacing":"0em","lineHeight":"1.2em"},"style":{"width":"100%"},"underline":"hoverOff","price":75,"productId":"1","size":"(100g)","title":"0100, SEI"}} />
              </div>
            </div>
            <div className="ssr-variant hidden-1ivvwh0">
              <div className="s-zdpmr7-container">
                <div className="s-49nxA s-kCXb3 s-1h44zd5 s-v-1h44zd5" data-border="true" data-name="Variant 1" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-811c3903-b4d4-45b6-ab6b-fe22327291e3, rgb(204, 204, 204))", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px", "width": "100%", "gridTemplateColumns": "repeat(3, 1fr)" }}>
                  <div style={{ "display": "flex", "flexDirection": "column", "rowGap": "10px", "width": "100%" }}>
                    <div className="s-17ckj3l" data-name="Cart">
                      <div className="s-mpqdtp" data-component-type="RichTextContainer" style={{ "--extracted-r6o4lv": "var(--token-b02124b3-4ff5-4cae-8e64-520884cca2e5, rgb(0, 0, 0))", "transform": "none" }}>
                        <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--extracted-r6o4lv, var(--token-b02124b3-4ff5-4cae-8e64-520884cca2e5, rgb(0, 0, 0)))" }}>No Items in Cart</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ "display": "flex", "flexDirection": "column", "rowGap": "10px", "width": "100%" }}>
                    <div className="s-1ghjtxf" />
                  </div>
                  <div style={{ "display": "flex", "flexDirection": "column", "rowGap": "10px", "width": "100%" }} />
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-1hiq1b5 hidden-18y05rb">
              <div className="s-zdpmr7-container">
                <div className="s-49nxA s-kCXb3 s-1h44zd5 s-v-73ew38" data-border="true" data-name="Variant 2" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-811c3903-b4d4-45b6-ab6b-fe22327291e3, rgb(204, 204, 204))", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px", "width": "100%", "gridTemplateColumns": "repeat(2, 1fr)" }}>
                  <div style={{ "display": "flex", "flexDirection": "column", "rowGap": "10px", "width": "100%" }}>
                    <div className="s-17ckj3l" data-name="Cart">
                      <div className="s-mpqdtp" data-component-type="RichTextContainer" style={{ "--extracted-r6o4lv": "var(--token-b02124b3-4ff5-4cae-8e64-520884cca2e5, rgb(0, 0, 0))", "transform": "none" }}>
                        <p className="s-text s-styles-preset-1jkewia" data-styles-preset="Y3WXAjc1B" dir="auto" style={{ "--s-text-color": "var(--extracted-r6o4lv, var(--token-b02124b3-4ff5-4cae-8e64-520884cca2e5, rgb(0, 0, 0)))" }}>No Items in Cart</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ "display": "flex", "flexDirection": "column", "rowGap": "10px", "width": "100%" }}>
                    <div className="s-1ghjtxf" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="overlay" />
        <div className="s-rugg0f" />
      </div>
      <div id="template-overlay" />
    </>
  );
}
