const loader = document.getElementById("rich-editor-loader");
const SELECTOR = "textarea[data-rich-editor]";

async function boot() {
  if (!loader || !document.querySelector(SELECTOR)) return;

  const { dataset } = loader;
  const [ck, vi] = await Promise.all([import(dataset.editor), import(dataset.translations)]);
  const {
    ClassicEditor, Essentials, Paragraph, Heading, Bold, Italic, Underline, Strikethrough, Subscript, Superscript,
    FontColor, FontBackgroundColor, Alignment, Link, AutoLink, List, Indent, IndentBlock, BlockQuote, HorizontalLine,
    Table, TableToolbar, TableProperties, TableCellProperties, Image, ImageToolbar, ImageCaption, ImageStyle,
    ImageResize, ImageUpload, ImageInsert, SimpleUploadAdapter, PasteFromOffice, RemoveFormat, Autoformat,
    WordCount
  } = ck;
  const token = document.querySelector('meta[name="csrf-token"]')?.content;

  const config = {
    licenseKey: "GPL",
    language: "vi",
    translations: [vi.default],
    plugins: [
      Essentials, Paragraph, Heading, Bold, Italic, Underline, Strikethrough, Subscript, Superscript, FontColor,
      FontBackgroundColor, Alignment, Link, AutoLink, List, Indent, IndentBlock, BlockQuote, HorizontalLine, Table,
      TableToolbar, TableProperties, TableCellProperties, Image, ImageToolbar, ImageCaption, ImageStyle, ImageResize,
      ImageUpload, ImageInsert, SimpleUploadAdapter, PasteFromOffice, RemoveFormat, Autoformat, WordCount
    ],
    toolbar: {
      items: [
        "undo", "redo", "|", "heading", "|", "bold", "italic", "underline", "strikethrough", "|", "fontColor",
        "fontBackgroundColor", "|", "alignment", "bulletedList", "numberedList", "outdent", "indent", "|", "link",
        "insertImage", "insertTable", "blockQuote", "horizontalLine", "|", "subscript", "superscript", "removeFormat"
      ],
      shouldNotGroupWhenFull: false
    },
    heading: {
      options: [
        { model: "paragraph", title: "Đoạn văn", class: "ck-heading_paragraph" },
        { model: "heading2", view: "h2", title: "Tiêu đề lớn", class: "ck-heading_heading2" },
        { model: "heading3", view: "h3", title: "Tiêu đề vừa", class: "ck-heading_heading3" },
        { model: "heading4", view: "h4", title: "Tiêu đề nhỏ", class: "ck-heading_heading4" }
      ]
    },
    link: {
      addTargetToExternalLinks: true,
      defaultProtocol: "https://"
    },
    image: {
      toolbar: ["imageTextAlternative", "toggleImageCaption", "|", "imageStyle:inline", "imageStyle:block", "imageStyle:side", "|", "resizeImage"],
      insert: { integrations: ["upload", "url"] }
    },
    table: {
      contentToolbar: ["tableColumn", "tableRow", "mergeTableCells", "tableProperties", "tableCellProperties"]
    },
    simpleUpload: {
      uploadUrl: dataset.uploadUrl,
      headers: token ? { "X-CSRF-Token": token } : {}
    }
  };

  const attach = (textarea) => {
    if (textarea.dataset.richReady) return;
    textarea.dataset.richReady = "1";
    textarea.removeAttribute("required");
    const counter = document.createElement("p");
    counter.className = "rich-editor-count";
    ClassicEditor.create(textarea, config)
      .then((editor) => {
        const words = editor.plugins.get("WordCount");
        const update = () => { counter.textContent = `${words.words} từ`; };
        words.on("update", update);
        update();
        editor.ui.view.element.after(counter);
      })
      .catch(() => {
        delete textarea.dataset.richReady;
      });
  };

  document.querySelectorAll(SELECTOR).forEach(attach);
  new MutationObserver(() => document.querySelectorAll(SELECTOR).forEach(attach)).observe(document.body, { childList: true, subtree: true });
}

boot();
