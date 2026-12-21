module RichTextHelper
  TAGS = %w[
    p br h2 h3 h4 strong b em i u s sub sup mark span a ul ol li blockquote hr pre code
    figure figcaption img table thead tbody tfoot tr th td
  ].freeze
  ATTRIBUTES = %w[href target rel src alt title width height colspan rowspan class style].freeze
  HTML_PATTERN = %r{</?[a-z][^>]*>}i
  STORAGE_LINK = %r{(src|href)="/(rails/active_storage/[^"]+)"}

  def rich_text_html(text, base_url)
    return if text.blank?

    html = text.match?(HTML_PATTERN) ? text : simple_format(ERB::Util.html_escape(text))
    clean = sanitize(html, tags: TAGS, attributes: ATTRIBUTES).to_str
    clean.gsub(STORAGE_LINK) { %(#{Regexp.last_match(1)}="#{base_url}/#{Regexp.last_match(2)}") }
  end
end
