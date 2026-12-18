/*
 * The email format of a newsletter issue.
 *
 * The page of an issue is the source of the newsletter that is sent by email.
 * With the parameter email_format=1 the content of the issue is rendered in
 * the width of an email: the preface and the post scriptum of the issue are
 * put in place and the lines are broken so that no line is wider than the
 * email. The result is copied into the email tool as it is.
 *
 * The preface and the post scriptum live in the front matter of the issue,
 * the body of the issue has a placeholder for each of them. The placeholder
 * is hidden in the body of the issue, the email shows it.
 */

/* The width of the text of the email. */
const SPC_EMAIL_FORMAT_WIDTH = 690;

/* The placeholder of the preface carries the token of the link to the issue
   itself in the data attribute. */
const SPC_EMAIL_FORMAT_LINK_TOKEN = "%link_self%";

function spc_initNewsletterEmail() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("email_format") !== "1") {
        return;
    }

    const article = document.querySelector(".newsletter-issue");
    const body = article ? article.querySelector(".article-body") : null;
    if (!body) {
        return;
    }

    const data = spc_newsletterEmailData();
    spc_newsletterEmailFill(body, data);

    /* Every link of the email tells where the click came from. */
    spc_newsletterEmailAddSource(body, data.publishDate);

    /* The content is rendered in the width of an email. */
    body.classList.add("newsletter-email-format");

    /*
     * The web fonts change the width of the text, so the lines are broken
     * after the fonts have arrived.
     */
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
            spc_newsletterEmailBreakLines(body, SPC_EMAIL_FORMAT_WIDTH);
        });
    } else {
        spc_newsletterEmailBreakLines(body, SPC_EMAIL_FORMAT_WIDTH);
    }
}

/*
 * The data of the issue: the preface, the post scriptum and the link to the
 * issue itself. The layout writes them into the page.
 */
function spc_newsletterEmailData() {
    const el = document.getElementById("newsletter-email-data");
    if (!el) {
        return {};
    }

    try {
        return JSON.parse(el.textContent);
    } catch (ex) {
        return {};
    }
}

/*
 * The text of the issue is plain text, so it is escaped before it is put
 * into the page.
 */
function spc_newsletterEmailText(text) {
    if (!text) {
        return "";
    }

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

/*
 * The same for a value that goes into an attribute.
 */
function spc_newsletterEmailAttribute(text) {
    if (!text) {
        return "";
    }

    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;");
}

/*
 * Put the preface and the post scriptum into their placeholders and show
 * them.
 */
function spc_newsletterEmailFill(body, data) {
    const placeholders = body.querySelectorAll("[data-intent]");

    Array.prototype.forEach.call(placeholders, function (el) {
        const intent = el.getAttribute("data-intent");
        let html = "";

        if (intent === "email_newsletter_preface") {
            html = spc_newsletterEmailText(data.preface);

            /*
             * The token of the link to the issue itself becomes the link. The
             * text of the link is the title of the issue.
             */
            const token = el.getAttribute("data-link-self-name") || SPC_EMAIL_FORMAT_LINK_TOKEN;
            const link = '<a href="' + spc_newsletterEmailAttribute(data.linkSelfUrl) +
                '" target="_blank" rel="noopener">' +
                spc_newsletterEmailText(data.linkSelfName) + "</a>";
            html = html.split(token).join(link);
        } else if (intent === "email_newsletter_post_scriptum") {
            /* The lines of the post scriptum are broken as they are. */
            html = spc_newsletterEmailText(data.postScriptum).replace(/\s+$/, "").replace(/\n/g, "<br />");
        } else {
            return;
        }

        el.innerHTML = html;

        /* The placeholder is hidden in the body of the issue, the email shows it. */
        el.style.display = "block";
    });
}

/*
 * The links of the email carry the source of the click, so that the traffic
 * of the newsletter can be told apart from the other traffic of the site.
 */
function spc_newsletterEmailAddSource(body, date) {
    if (!date) {
        return;
    }

    const links = body.querySelectorAll("a[href]");

    Array.prototype.forEach.call(links, function (link) {
        link.setAttribute("href", spc_newsletterEmailSourceUrl(link.getAttribute("href"), date));
    });
}

/*
 * The link with the source of the click in it. A link that stays on the page
 * is left alone.
 */
function spc_newsletterEmailSourceUrl(url, date) {
    if (!url) {
        return url;
    }

    const trimmed = url.trim();
    if (!trimmed || trimmed.charAt(0) === "#" ||
        trimmed.indexOf("mailto:") === 0 || trimmed.indexOf("javascript:") === 0) {
        return url;
    }

    /* The parameter goes before the anchor of the link. */
    const hash = trimmed.indexOf("#");
    const base = hash === -1 ? trimmed : trimmed.substring(0, hash);
    const fragment = hash === -1 ? "" : trimmed.substring(hash);

    const separator = base.indexOf("?") === -1 ? "?" : "&";

    return base + separator + "source=newsletter_" + date + fragment;
}

/*
 * Break the lines of the text so that no line is wider than the given width.
 *
 * The width of the lines is measured with the browser: the text is laid out
 * in the width of the email, and a break is put where the browser started a
 * new line. The breaks are collected first and inserted afterwards, so that
 * the measuring is not disturbed by the changes.
 */
function spc_newsletterEmailBreakLines(container, maxWidth) {
    const blocks = container.querySelectorAll("p, li, h1, h2, h3, h4, h5, h6, blockquote, pre");
    const breaks = [];

    /* The text is measured in the width of the email. */
    const oldWidth = container.style.width;
    const oldMaxWidth = container.style.maxWidth;
    container.style.width = maxWidth + "px";
    container.style.maxWidth = maxWidth + "px";

    Array.prototype.forEach.call(blocks, function (block) {
        let previousRight = null;

        spc_newsletterEmailWords(block).forEach(function (word) {
            const rect = word.range.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) {
                /* The word is not visible. */
                return;
            }

            /*
             * A word that starts to the left of the end of the word before it
             * is on a line of its own.
             */
            if (previousRight !== null && rect.left < previousRight - 1) {
                breaks.push(word);
            }

            previousRight = rect.right;
        });
    });

    container.style.width = oldWidth;
    container.style.maxWidth = oldMaxWidth;

    spc_newsletterEmailInsertBreaks(breaks);
}

/*
 * The words of a block, each with a range that covers it.
 */
function spc_newsletterEmailWords(block) {
    const words = [];
    const filter = {
        acceptNode: function (node) {
            const parent = node.parentElement;
            if (!parent) {
                return NodeFilter.FILTER_REJECT;
            }

            /*
             * Only the text of the block itself. The text of a block inside
             * the block belongs to that block.
             */
            const owner = parent.closest("p, li, h1, h2, h3, h4, h5, h6, blockquote, pre");
            if (owner !== block) {
                return NodeFilter.FILTER_REJECT;
            }

            return NodeFilter.FILTER_ACCEPT;
        }
    };

    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, filter);
    let node = walker.nextNode();

    while (node) {
        const text = node.nodeValue;
        const pattern = /\S+/g;
        let match = pattern.exec(text);

        while (match !== null) {
            const range = document.createRange();
            range.setStart(node, match.index);
            range.setEnd(node, match.index + match[0].length);

            words.push({node: node, offset: match.index, range: range});

            match = pattern.exec(text);
        }

        node = walker.nextNode();
    }

    return words;
}

/*
 * Put the breaks into the text.
 *
 * The breaks of a text node are inserted from the end of the node, so that
 * the offsets of the breaks that are left stay valid.
 */
function spc_newsletterEmailInsertBreaks(breaks) {
    const byNode = new Map();

    breaks.forEach(function (word) {
        if (!byNode.has(word.node)) {
            byNode.set(word.node, []);
        }
        byNode.get(word.node).push(word.offset);
    });

    byNode.forEach(function (offsets, node) {
        offsets.sort(function (a, b) {
            return b - a;
        });

        offsets.forEach(function (offset) {
            const rest = node.splitText(offset);
            const br = document.createElement("br");
            node.parentNode.insertBefore(br, rest);
        });
    });
}
