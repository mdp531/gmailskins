function gms_start() {


top.js.gms_allImportant = function(css) {
	return css.replace(/;/g," !important;"); // make all !important, must use ; in css
}


top.js.gms_addStyle = function(css, single) { //single true when applying only to one iframe (for the preview)
	if(top.main) {
			
		css = top.js.gms_allImportant(css);
		//css = css.replace(/pineappleturnover/g,";"); // [18:07] frb: halibut: so make it &trade~ and then replace ~ with ;   - since you're already on crack,    ~ is used in some selectors, pineappleturnover it is
		
		for(var i=0; i<top.main.frames.length; i++) { // apply to all iframes (speed issues - fixed)
		
			//if(top.main.frames[i].document.getElementsByTagName("style").length > 0) {  // We only want to add our css to frames that already have styles
			if(top.main.frames[i].name[0] == "v") {  // We only want to add our css to frames named v#
			
				var style = document.createElement('style');
				style.type = 'text/css';
				style.id = "gms_style";
				style.innerHTML = css;
				
				//gms_added_styles[gms_added_styles.length] = top.main.frames[i].document.getElementsByTagName('head')[0].appendChild(style); // append the style tag to the first head tag of the frame
				
				var head = top.main.frames[i].document.getElementsByTagName('head')[0];
				
				//if(head.lastChild.id == "gms_style") { // we have been here before
				var style_el = top.main.frames[i].document.getElementById("gms_style"); // we have been here before
				if(style_el) {
					//head.replaceChild(style,head.lastChild);
					head.replaceChild(style,style_el);
 
				} else { //no gms_style applied yet
				
					head.appendChild(style); // append the style tag to the first head tag of the frame
					
				}
				
				if(single) {
				break;
				}
			
			}
			
		}
	} 
	
}




top.js.gms_skins = [];
function gms_skin(name, icon, css, ig_css) {
	this.name = name;
	this.icon = icon;
	this.css = css;
	this.ig_css = ig_css;
	gms_skins[name] = this; // allows gms_skins.name
	gms_skins[gms_skins.length] = this; // allows gms_skins[i]
	
}













function gms_genSkinCssBland(base,extra_css) {


var my_skin = extra_css + "" +

// General stuff on every page
"div#ds_inbox img {display: none;}" + //hide logo
//"div#ds_inbox:before { content:'Google'; font-weight:bold; font-size:25px; color:" + base[2] + "; }" + // insert google in to logo
//"div#ds_inbox { -moz-border-radius:10px; margin-right:6px; margin-top:8px; text-align:center; background-color: " + base[4] + "; border: 1px solid " + base[7] + "; }" + // replace with our own logo
//"div#ds_inbox:hover { background-color: " + base[3] + "; }" + // logo hover
//"div#ds_inbox:after { content:'Mail'; font-size:10px; letter-spacing: 2px; color:" + base[6] + "; }" + // insert mail in to logo
// ABOVE four - Google Mail   BELOW four - Gmail TM
//"div#ds_inbox:before { content:'Gmail'; font-weight:bold; font-size:25px; color:" + base[2] + "; }" + // insert google in to logo
//"div#ds_inbox { -moz-border-radius:10px; margin-right:6px; margin-top:8px; text-align:center; background-color: " + base[4] + "; border: 1px solid " + base[7] + "; }" + // replace with our own logo
//"div#ds_inbox:hover { background-color: " + base[3] + "; }" + // logo hover
//"div#ds_inbox:after { content:'TM'; vertical-align:top; font-size:7px; letter-spacing: 2px; color:" + base[8] + "; }" + // insert tm

"div#ds_inbox { background-image:url('chrome://gmskins/skin/gmail-noaa.png'); border:0px; width:129px; height:59px; padding:0px; background-repeat: no-repeat; }" + // that's more like it!


"body { background-color:" + base[1] + ";}" + //main background
"b.rnd { display: none; }" + // remove all the rounded borders, we can do this with -moz-border-radius
"div > table.rno { -moz-border-radius:5px; border:1px solid " + base[9] + "; background-color:" + base[2] + "; color:" + base[8] + ";}" + // the msgs that appear at the top of the screen
"div#ft > div[class='c s b'] { color:" + base[6] + ";}" + // storage details in footer
"div#lo { background-color:" + base[5] + ";}" + // loading text
//"body { background: url(chrome://gmskins/content/redbg3.jpg); background-attachment: fixed; }" + // for red


//mailbox page
"div#co > div#tc_top > table.th, div#co > div#tct > table.th, div#co > div#tct > .tbc { background-color:" + base[5] + "; -moz-border-radius:17px 17px 0px 0px; }" + //top header on inbox,  tc_top changed to tcb on 1st/03/06
"div#co > div#tc_bot > table.th, div#co > div#tcb > table.th, div#co > div#tcb > .tbc { background-color:" + base[5] + "; -moz-border-radius:0px 0px 15px 15px; }" + //bottom footer on inbox
"div#co > div { border-left-color:" + base[5] + ";}" + //the vertical bar to the right of nav
"table.tlc#tb tbody tr.ur { background-color:" + base[0] + ";}" + //unread messages
"tr.rr { background-color:" + base[2] + ";}" + // make all of the rows one colour, if zebra tables are enabled, half of them will be made transparent
//"table.tlc#tb tbody tr.rr { background-color:" + base[2] + ";}" + //read messages (only if we don't want zebra tables)
//"tr.rr[id$='1'],tr.rr[id$='3'],tr.rr[id$='5'],tr.rr[id$='7'],tr.rr[id$='9'] { background-color:" + base[1] + ";}" + // zebra tables for read messages :)
//"tr.rr[id$='0'],tr.rr[id$='2'],tr.rr[id$='4'],tr.rr[id$='6'],tr.rr[id$='8'] { background-color:" + base[2] + ";}" + // /me grumbles about FF1.5 not supporting :nth-child()
//"tr.rr[id$='1'],tr.rr[id$='3'],tr.rr[id$='5'],tr.rr[id$='7'],tr.rr[id$='9'] { background-color:" + base[2] + ";}" + // zebra tables for read messages :)
"table.tlc#tb tbody tr.ur:hover,table.tlc#tb tbody tr.rr:hover { background-color:" + base[3] + ";}" + //hover messages
"tr.rr > td, tr.ur > td { border-bottom-color:" + base[1] + ";}" + 
"span.lz>span.l { color:" + base[9] + ";}" + //select message actions
"span.lz>span.l:hover { color:" + base[1] + ";}" + //select message actions
"td.v, td.t { -moz-opacity:0.70; }" + // Make the stars a little less bright
"td.v:hover, td.t:hover { -moz-opacity:0.90; }" + // stars on hover


//"table.tlc#tb > tbody tr:hover td+td+td > span[id^='_user_']:last-child:after { position:relative; text-indent: -999px; content:attr(id); }" + // email address on hover! doesn't work yet


//view message page
"div#co > table.th, div#co > table + div + div.tbc, table + div.tbc { -moz-border-radius:17px 17px 0px 0px; background-color:" + base[5] + ";}" + //This selects the header and footer on the view message page, 
"div#co > div + div + table.th, div#co > div + div + div.tbc { -moz-border-radius:0px 0px 17px 17px; background-color:" + base[5] + ";}" + //This selects just the footer (because it follows a div)
"div#co > div > div#rh { background-color:transparent; }" + // remove white background from adverts
".ctl { background-image:url(chrome://gmskins/skin/card_tl.png); }" + // top left
".ctop { background-image:url(chrome://gmskins/skin/card_top.png); }" + // top centre
".ctr { background-image:url(chrome://gmskins/skin/card_tr.png); }" + // top right
".cbl,.cb { background-image:url(chrome://gmskins/skin/card_left.png); }" + // left middle
".cb2 { background-image:url(chrome://gmskins/skin/card_left2.png); background-color:transparent; }" + // left middle 2
"#compose_form.cf .cb2, #compose_form.cf.cb2 { background-image:none; }" + // left middle 2 (when replying to a message)
".cbtl { background-image:url(chrome://gmskins/skin/card_bl.png); }" + // bottom left
".cbot { background-image:url(chrome://gmskins/skin/card_bot.png); }" + // bottom centre
".cbtr { background-image:url(chrome://gmskins/skin/card_br.png); }" + // bottom right
".stl { background-image:url(chrome://gmskins/skin/card_stl.png); }" + // left of closed thread
"table[id^='mf_'] { background-color:transparent; }" + // remove blue bottom on reply and draft page
"div[id^='serd_'] > div { background-color:" + base[3] + "; }" + //background of display external images panel


//compose page and reply
"div#co > div[style~='scroll'] { background-color:" + base[5] + ";}" + //there are three divs here, we only want the 1st and 3rd! (for hiding the blue lines just below the header and just above the footer on the compose page only)
"form.cf#compose_form { -moz-border-radius: 0px 5px 5px 5px; background-color:" + base[5] + ";}" + // the header and footer on compose and reply page
"td > div.ci { background-color:" + base[3] + ";}" + // The background of the from/to/subject area (compose and reply) 
"table.ctb > tbody > tr > td.ci[id^='tt_'] > div + div,div.smb { background-color:" + base[3] + ";}" + // background around the email body textarea
"td.crtab { background-color:" + base[5] + "; }" + // small reply tab
".rtab td { color:" + base[8] + "; }" + // small reply tab unselected


// email auto complete
"div#hm { background-color:" + base[2] + "; }" + // dropdown border
//"div#hm span.l { background-color:" + base[1] + "; color:" + base[9] + "; }" + // menu item
//"div#hm span.l:hover { background-color:" + base[2] + "; }" +
"div#hm span.anosel, div#hm span.l { background-color:" + base[1] + "; color:" + base[9] + "; }" + // menu item (chat and without)
"div#hm span.asel, div#hm span.sel { background-color:" + base[2] + "; }" +


// contacts page
"div#co > div.chc { -moz-border-radius:10px 10px 0px 0px; background-color:" + base[5] + ";}" + // header on contacts page
"div#co > div > div.chc { -moz-border-radius:0px 0px 5px 5px; background-color:" + base[5] + ";}" + // footer on contacts page
"div#co > form > div { border-left-color:" + base[5] + ";}" + // left border on contacts page
"div#co > div#tc_top > div:last-child { background-color:" + base[5] + "; }" + // bottom on add contact page


// trash/spam page
"div#co div#tbd span#ttw > div { background-color:" + base[3] + ";}" + // "more than 30 days will be automatically deleted" message


//navigation
"div#nav { background-color:" + base[1] + "; }" +
"div#nav table.cv > tbody > tr { background-color:transparent;}" + // selected nav option border and content, make transparent (this is the element with the colour, but we will apply it to parent table
"div#nav table.cv { -moz-border-radius: 5px 0px 0px 5px; background-color:" + base[5] + ";}" + // selected nav option (we only want the one td)
"span.lk,div.lk,td.lk,a,.l,.mxh, .lk, .lkw, span[style^='color: rgb(0, 0, 204)'] { color:" + base[9] + ";}" + // links, the last rule catches all spans with a suspiciously linky colour     // a make following redundant: a.lk,a.lc


// the side left panels (labels/invites)
"div[id^='nb_'] > div > div[style] { -moz-border-radius: 5px; background-color:" + base[5] + ";}" + // the left panels border/heading
"div[id^='nb_'] > div > div[style]:hover { -moz-border-radius: 5px; background-color:" + base[4] + ";}" + // the left panels border/heading on hover
"div[id^='nb_'] > div > div > table.nb { background-color:" + base[2] + ";}" + // the left panels content


// Create a filter / Search options dialogues
"table > tbody > tr > td > div.s#mt1 > div { -moz-border-radius: 10px 10px 0px 0px; background-color:" + base[5] + ";}" + // create a filter and search options header
"div#mt2 > div > form#as_f > table {background-color:" + base[2] + ";}" + // search options background
"div#mt2 > div > div {background-color:" + base[2] + ";}" + // create a filter background
"div#mt2 > div {background-color:" + base[5] + ";}" + // create a filter and search options border


// the html formatting toolbar/menus & spellcheck
"div.tbo { -moz-border-radius:5px; background-color:" + base[3] + ";}" + // toolbar object
"div.tbo .tbb { border-style:outset; border-color:" + base[5] + "; background-color:" + base[2] + ";}" + //toolbar button unselected  (used to be div, now img)
"div.tbo .tbb:hover { background-color:" + base[1] + ";}" + //toolbar button unselected hover
"div.tbo .ob { border-style:inset; background-color:" + base[0] + ";}" + //toolbar button selected
"div.tbo .ob:hover { background-color:" + base[0] + ";}" + //toolbar button selected hover
"div.dvm { background-color:" + base[2] + "; border: 2px outset " + base[2] + "; }" + // the border of the drop down formatting menus
"div.dvm > span.spo { background-color:" + base[2] + ";}" + // the background of the drop down formatting menu items
"div.dvm > span.spo:hover { background-color:" + base[4] + ";}" + // the background of the drop down formatting menu items (hover)
"div[id^='spm_'].sm { border: 2px outset " + base[2] + "; }" + // the border of the spell check menu
"div[id^='spm_'].sm > span { background-color:" + base[2] + "; }" + // the background of spell check item
"div[id^='spm_'].sm > span:hover { background-color:" + base[4] + "; }" + // background of spell check item (hover)


// settings page, rest
"div#co > table.pr > tbody > tr > td#pp { background-color:" + base[2] + ";}" + // the background of each settings tab
"div#co > table.pr > tbody > tr > td#pp table.pe > tbody > tr td.pr { background-color:" + base[4] + ";}" + // the horizontal rules on the settings page
"div#co > table.pr > tbody > tr { border-width:1px; background-color:" + base[5] + ";}" + // colour most of settings page
"div#co > table.pr { border-width:0px; background-color:" + base[5] + ";}" + //the bottom and right borders of settings table
"div#co > table.pr > tbody > tr > td#pm span.psm { -moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:" + base[2] + ";}" + //selected settings tab
"div#co > table.pr > tbody > tr > td#pm span.lk, div#co > table.pr > tbody > tr > td#pm span.pum { -moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:" + base[4] + ";}" + //unselected settings tab, lk changed to pum on 1st/03/06


// settings page webclips
"div#co > table.pr > tbody > tr > td#pp div.pf { border-bottom-color:" + base[4] + ";}" + // horizontal rule on webclip tab
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl { background-color:" + base[4] + "; border-right-color:" + base[2] +";}" + // left area of webclip tab
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl div#cp_r form > span.lg { color:" + base[9] + "; }" + // small text below the search box on webclip tab
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl > div#cp_r { border:none; }" + // webclip search border 1
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl > div#cp_r > div { border-color:" + base[3] + "; }" + // webclip search border 2
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl > div.pch { border-color:" + base[4] + "; }" + // unselected webclip sub-tab
"div#co > table.pr > tbody > tr > td#pp table.pct td.pcl > div.pcn { border-right-color:" + base[2] + "; background-color:" + base[2] + "; }" + // selected webclip sub-tab


// actual webclips
"div#fb { border-width:0px; background-color: transparent;}" +
"div#fb div#fbv > table tr > td[id^='fb'] { border-style:outset; font-weight:normal; color:" + base[4] + "; border-color:" + base[1] + "; } " + // < > buttons (background colour is with rest of form elements)


// form elements
"button, input[type='submit'],div#fbv > table tr > td[id^='fb']  { background-color:" + base[2] + "}" + // buttons, last is webclips < > 
"button:hover, input[type='submit']:hover, div#fbv > table tr > td[id^='fb']:hover  { background-color:" + base[1] + ";}" + // buttons:hover
"select { background-color:" + base[1] + "}" + // selects
"select>option#mac,body select>option#al { font-weight:bold; background-color:" + base[2] + ";}" + // select option "headings"
"input[type='text'],input[name='q'] { border-color: " + base[2] + "; background-color:" + base[0] + ";}" + // textbox
"input[type='text']:hover, input[name='q']:hover { border-color: " + base[7] + "; background-color:" + base[0] + ";}" + // textbox
"input[type='text']:focus, input[name='q']:focus { border-color: " + base[3] + "; background-color:white; }" + // textbox
"div.popup, div.pu { background-color:" + base[2] + ";}" + // Gmail roll their own combo box (used for language select and chat status select)
"div.popup > MENU > li a:hover, div.pu > MENU > li a:hover { background-color:" + base[3] + "; }" +


// Border around attachment images
"table.att a > img[src*='?view=att'] { border: 3px solid " + base[3] + "; }" + // -moz-image-region:(5px auto auto 5px); }" +


// Vacation bar
"div.vtb { border-color:" + base[5] + "; background-color:" + base[2] + ";}" +

// chat
".bz_mecd { background-color:" + base[5] + ";}" +
".bz_co { background:none;}" + // add contact/show all links
".bz_rr { background-color:" + base[1] + ";}" + //contact list
".bz_rr > div:hover { background-color:" + base[2] + ";}" + // contact list hover
"div.bz_rlsp, p.bz_rl { background-color:" + base[2] + "; }" + // contact list hr
"div#bzrstrmgmt + div.s { background-color:" + base[2] + "; border-color:" + base[4] + "; }" + // username/status area
"div#pop tr:first-child > td[colspan] { background-color:" + base[4] + ";}" + // annoying mail/chat popup 

"div.bz_mestri { background-color:transparent; border-color:" + base[2] + ";}" +
"div.bz_mestri_on { background-color:transparent; border-color:" + base[4] + ";}" +
"div.bz_mestri_over { background-color:" + base[3] + "; border-color:" + base[4] + "; }" +
"div.bz_mecs { border-color:" + base[2] + "; }" +
"div.bz_mecs_on,div.bz_mecs_over { border-color:" + base[4] + "; }" +

//"div.bz_mestri:hover { background-color:" + base[4] + "; }" +

// ===== The CSS below skins other scripts (eg greasemonkey scripts)

// Skin 'Persistent Searches' panel and settings dialogue
"div.searchesContainer { background-color:" + base[5] + "; }" +
"div.searchesContainer > div.innerContainer { background-color:" + base[2] + "; }" +
"div.searchesContainer > div.innerContainer .divider { background-color:" + base[4] + "; }" +
"div.searchesBlock { background-color:" + base[5] + "; }" +
"div.searchesBlock > div.searchesBlockList, div.searchesBlock > div.editLink { background-color:" + base[2] + "; }" +

// Skin 'Conversation Preview' panel
".PV_buttons { background-color:" + base[2] + "; }" +


// Skin the ig column border, skinning the contents of the iframe requires chrome rights (different hostname)
"div#gms_ig_div { border-left: 1px solid " + base[5] + "; background-color:" + base[2] + "; border-right: 1px solid " + base[5] + "; margin-right:9px;}" + // 9px to compensate for the left inbox border which doesn't count towards the element width with display:table


// chat status
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child { overflow:hidden; }" + // this is to remove white background from status icon
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/available_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/available_white1.gif); }" +
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/busy_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/busy_white1.gif); }" +
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/idle_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/idle_white1.gif); }" +


"span[style*='url(im/divein_active.gif)'] { background-image:url(http://mail.google.com/mail/images/triangle.gif); }" + // buddy list menu arrow, change the blue one to black
"img[src='im/checkmark_blue.gif'] { padding-left:9px; background-image:url('chrome://gmskins/skin/checkmark_black.gif'); width:0px; height:9px; }" + // replace blue checkbox with our own


// inbox/calendar tabs at top left
"table.ccc { background: none; }" +

// add event section on compose
".ei,.cet { background: none; }" +
".cet,.ceb { border-color:" + base[6] + ";}" +
"tr[id^='evblrow_'] { background:none; }" +



"";


return my_skin;

}
















// base is an array of hex codes to put in our css
// genSkinCssPref is an array giving details of which elements to output css for
// extra_css is any extra css
function gms_genSkinCss(body,logo,stars,messages,headerfooter,filtersearch,formelements,navigation,settings,labelsinvites,chatpopup,compose,toolbar,menus,info,webclips,igframe,base,genSkinCssPref,extra_css) {





// if(genSkinCssPref[0]) {
// my_skin[my_skin.length] = "" +
// "div#ds_inbox img {display: none;}" + //hide logo
// "div#ds_inbox:before { content:'Gmail'; font-weight:bold; font-size:25px; color:" + base[2] + "; }" + // insert google in to logo
// "div#ds_inbox { -moz-border-radius:10px; margin-right:6px; margin-top:8px; text-align:center; background-color: " + base[4] + "; border: 1px solid " + base[7] + "; }" + // replace with our own logo
// "div#ds_inbox:hover { background-color: " + base[3] + "; }" + // logo hover
// "div#ds_inbox:after { content:'TM'; vertical-align:top; font-size:7px; letter-spacing: 2px; color:" + base[8] + "; }"; + // insert tm
// "";
// }

var css_params = [logo,body,messages,headerfooter,filtersearch,formelements,navigation,settings,labelsinvites,chatpopup,compose,toolbar,menus,info,webclips,igframe];


for(var i=0; i < css_params.length; i++) {
	var curr_array = css_params[i];
	for(var i2=0; i2 < curr_array.length; i2++) {
	
		if(curr_array[i2].indexOf(";") != -1) {
			// css
		} else if(curr_array[i2].indexOf("#") == 0 && curr_array[i2].length < 8) {
			curr_array[i2] = "background-color:" + curr_array[i2] + ";";
		} else if(curr_array[i2].indexOf(".") != -1) {
			

			if(curr_array[i2].indexOf("/") == 0) {
				curr_array[i2] = "background-image:url('chrome://gmskins/skin" + curr_array[i2] + "');";
			} else {
				curr_array[i2] = "background-image:url('" + curr_array[i2] + "');";
			}
		
		}
		
		
	
	}

}


var my_skin = [extra_css];

if(body.length > 0) {
my_skin[my_skin.length] = "" +
"body { " + body[0] + "}" + //main background
"";

}


if(logo.length > 1) {
my_skin[my_skin.length] = "" +
"div#ds_inbox img { display: none; }" +
"div#ds_inbox { " + logo[0] + " border:0px; width:" + logo[1] + "; height:" + logo[2] + "; padding:0px; background-repeat: no-repeat; }" +
"";

}



if(stars.length > 1) {

my_skin[my_skin.length] = "" +
"td.v { background-image:url(chrome://gmskins/skin/stars/" + stars[0] + "); }" + // stars on inbox
"td.t, td[style^='background-image: url(images/star_on_2.gif)'] { background-image:url(chrome://gmskins/skin/stars/" + stars[1] + "); }" +
"td[style^='background-image: url(images/star_off_2.gif)'] { background-image:url(chrome://gmskins/skin/stars/" + stars[0] + "); }" +
"td.v, td.t { -moz-opacity:" + stars[2] + "; }" + // Make the stars a little less bright
"td.v:hover, td.t:hover { -moz-opacity:1; }" + // stars on hover
"";

}



if(messages.length > 1) {


my_skin[my_skin.length] = "" +
"table.tlc#tb tbody tr.ur { " + messages[0] + "}" + //unread messages
"tr.rr { " + messages[1] + "}" + // make all of the rows one colour, if zebra tables are enabled, half of them will be made transparent
"table.tlc#tb tbody {" + messages[2] + "}" + // zebra 2 colour
"table.tlc#tb tbody tr.ur:hover,table.tlc#tb tbody tr.rr:hover {" + messages[3] + "}" + //hover messages
"tr.rr > td, tr.ur > td { " + messages[4] + "}" + 
"";
}



if(headerfooter.length > 1) {
my_skin[my_skin.length] = "" +
//mailbox page
"div#co > div#tc_top > table.th, div#co > div#tct > table.th, div#co > div#tct > * { " + headerfooter[0] + " }" + //top header on inbox,  tc_top changed to tcb on 1st/03/06
"div#co > div#tc_bot > table.th, div#co > div#tcb > table.th, div#co > div#tcb > * { " + headerfooter[1] + " }" + //bottom footer on inbox
"div#co > div { " + headerfooter[2] + " }" + //the vertical bar to the right of nav
// view message page
"div#co > table.th, div#co > table + div.tbc { " + headerfooter[0] + ";}" + //This selects the header and footer on the view message page, 
"div#co > div + div + table.th, div#co > div + div.tbc { " + headerfooter[1] + "}" + //This selects just the footer (because it follows a div)
// contacts page
"div#co > div.chc { " + headerfooter[0] + "}" + // header on contacts page
"div#co > div > div.chc { " + headerfooter[1] + "}" + // footer on contacts page
"div#co > form > div { " + headerfooter[2] + "}" + // left border on contacts page
"div#co > div#tc_top > div:last-child, div#co > div#tct > div:last-child { " + headerfooter[1] + "}" + // bottom on add contact page

"";
}



if(filtersearch.length > 1) {
my_skin[my_skin.length] = "" +

// Create a filter / Search options dialogues
"table > tbody > tr > td > div.s#mt1 > div { " + filtersearch[0] + "}" + // create a filter and search options header
"div#mt2 > div > form#as_f > table, div#mt2 > div > div {" + filtersearch[1] + "}" + // search options background, create a filter background
"div#mt2 > div {" + filtersearch[2] + "}" + // create a filter and search options border
"";
}




if(formelements.length > 1) {
my_skin[my_skin.length] = "" +

// form elements

"button, input[type='submit']  { " + formelements[0] + "}" + // buttons
"button:hover, input[type='submit']:hover {" + formelements[1] + " }" + // buttons:hover
"select { " + formelements[2] + "}" + // selects
"select>option#mac,body select>option#al { " + formelements[3] + "}" + // select option "headings"
"input[type='text'],input[name='q'] { " + formelements[4] + "}" + // textbox
"input[type='text']:hover, input[name='q']:hover {" + formelements[5] + " }" + // textbox
"input[type='text']:focus, input[name='q']:focus { " + formelements[6] + " }" + // textbox

"";
}


//[background-color:1;,         ,-moz-border-radius: 5px 0px 0px 5px; background-color:5;,]
if(navigation.length > 1) {
my_skin[my_skin.length] = "" +
//navigation
"div#nav { " + navigation[0] + " }" +
"div#nav table.cv > tbody > tr { background-color:transparent;}" + // selected nav option border and content, make transparent (this is the element with the colour, but we will apply it to parent table

"div#nav table.cv span.lk, div#nav div.nl span.lk { width:100%; height:100%; display:block; }" + // this makes the whole button area clickable
"div#nav table.cv {" + navigation[2] + " width:" + navigation[3] + "; height:" + navigation[4] + "; background-repeat: no-repeat; margin:0px 0px 4px 0px; }" + // selected nav option (we only want the one td)
"div#nav div.nl {" + navigation[1] + " width:" + navigation[3] + "; height:" + navigation[4] + "; background-repeat: no-repeat;}" +
"div#nav div.nl:hover {" + navigation[2] + " width:" + navigation[3] + "; height:" + navigation[4] + "; background-repeat: no-repeat;}" +

"div#co { margin-left:" + navigation[3] + "; padding-left:6px; }" + // stop inbox overlapping nav

"span.lk,div.lk,td.lk,a,.l,.mxh, .lk, .lkw, span[style^='color: rgb(0, 0, 204)'] { color:" + base[9] + ";}" + // links, the last rule catches all spans with a suspiciously linky colour     // a make following redundant: a.lk,a.lc


"span.lz>span.l { color:" + base[9] + ";}" + //select message actions
"span.lz>span.l:hover { color:" + base[1] + ";}" + //select message actions



"";
}



// [off, hover, on, settings page background, main border/header, hr]
// ["-moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:4;","","-moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:2;","background-color:2;","border-width:0px; background-color:5;"," background-color:4;"]


if(settings.length > 1) {
my_skin[my_skin.length] = "" +
// settings page, rest

"td#pm > span.lk, td#pm > span.pum {" + settings[0] + " margin-right:" + settings[3] + ";}" + //unselected settings tab, lk changed to pum on 1st/03/06
"td#pm > span.lk:hover, td#pm > span.pum:hover {" + settings[1] + "}" + //unselected settings tab, lk changed to pum on 1st/03/06
"td#pm > span.psm {" + settings[2] + " margin-right:" + settings[3] + ";}" + //selected settings tab
"table.pr > tbody > tr > td#pp {" + settings[4] + "}" + // the background of each settings page
"div#co > table.pr {" + settings[5] + "}" + //border/header of settings table
"td#pp table.pe > tbody > tr td.pr {" + settings[6] + "}" + // the horizontal rules on the settings page, rule on webclip tab
"td#pp div.pf { border-bottom:" + settings[7] + "; }" + // horizontal rule on webclip tab
"td#pp table.pct td.pcl > div#cp_r { border:none; }" + // webclip search border 1
"td#pp table.pct td.pcl > div#cp_r > div { border-bottom:" + settings[7] + "; border-top:" + settings[7] + "; }" + // webclip search border 2

// settings page webclips
"td#pp table.pct td.pcl { " + settings[8] + " border-right:" + settings[9] + "; }" + // left area of webclip tab
"td#pp table.pct td.pcl > div.pch { border:none; }" + // unselected webclip sub-tab
"td#pp table.pct td.pcl > div.pcn { border:" + settings[9] + "; border-right-width:0px; " + settings[4] + "}" + // selected webclip sub-tab

"td#pp table.pct td.pcl div#cp_r form > span.lg { color:" + base[9] + "; }" + // small text below the search box on webclip tab


"";
}




if(labelsinvites.length > 1) {

// [-moz-border-radius: 5px; background-color:" + base[5] + ";,-moz-border-radius: 5px; background-color:" + base[4] + ";, background-color:" + base[2] + ";]


my_skin[my_skin.length] = "" +
// the side left panels (labels/invites)
"div[id^='nb_'] > div > div[style] { -moz-border-radius: 5px; " + labelsinvites[0] + "}" + // the left panels border/heading
"div[id^='nb_'] > div > div[style]:hover { -moz-border-radius: 5px; " + labelsinvites[1] + "}" + // the left panels border/heading on hover
"div[id^='nb_'] > div > div > table.nb {" + labelsinvites[2] + "}" + // the left panels content




// chat
".bz_mecd {" + labelsinvites[0] + "}" + // chat heading
"div[id^='nb_'] > div > div[style]:hover .bz_mecd {" + labelsinvites[1] + "}" + // chat heading hover

".bz_co { background:none;}" + // add contact/show all links
".bz_rr {" + labelsinvites[2] + "}" + //contact list
".bz_rr > div:hover { " + labelsinvites[3] + "}" + // contact list hover
"div.bz_rlsp, p.bz_rl { " + labelsinvites[3] + " }" + // contact list hr
"div#bzrstrmgmt + div.s { " + labelsinvites[3] + " border-color:" + base[4] + "; }" + // username/status area



"div.bz_mestri { background-color:transparent; border-color:" + base[2] + ";}" +
"div.bz_mestri_on { background-color:transparent; border-color:" + base[4] + ";}" +
"div.bz_mestri_over { background-color:" + base[3] + "; border-color:" + base[4] + "; }" +
"div.bz_mecs { border-color:" + base[2] + "; }" +
"div.bz_mecs_on,div.bz_mecs_over { border-color:" + base[4] + "; }" +

"div.bzea { background-color:" + base[2] + "; border-color:" + base[4] + ";}" + // chat error msg



"";



}




if(chatpopup.length > 1) {

my_skin[my_skin.length] = "" +
"div#pop tr:first-child > td[colspan] {" + chatpopup[0] + "}" + // annoying mail/chat popup 
"div#pop > table > tbody > tr > td >table {" + chatpopup[1] + "}" +
"";

}


// header & footer, background
// [-moz-border-radius: 0px 5px 5px 5px; background-color:5,3,
if(compose.length > 1) {
my_skin[my_skin.length] = "" +
//compose page and reply
"div#co > div[style~='scroll'] { background:none;}" + //there are three divs here, we only want the 1st and 3rd! (for hiding the blue lines just below the header and just above the footer on the compose page only)
"form.cf#compose_form > table {" + compose[0] + "}" + // the header and footer on compose and reply page
"td > div.ci > * {" + compose[1] + "}" + // The background of the from/to/subject area (compose and reply) 
"table.ctb > tbody > tr > td.ci[id^='tt_'] > div + div,div.smb {" + compose[1] + "}" + // background around the email body textarea
"td.crtab {" + compose[1] + "}" + // small reply tab
".rtab td { color:" + base[8] + "; }" + // small reply tab unselected
"";
}



//[-moz-border-radius:5px; background-color:3;,border-style:outset; border-color:5; background-color:[2];,background-color:[1];,border-style:inset; background-color:[0];]
//[toolbar main,unselected,unselected hover, selected]
if(toolbar.length > 1) {
my_skin[my_skin.length] = "" +
// the html formatting toolbar
"div.tbo {" + toolbar[0] + "}" + // toolbar object
"div.tbo .tbb {" + toolbar[1] + "}" + //toolbar button unselected  (used to be div, now img)
"div.tbo .tbb:hover {" + toolbar[2] + "}" + //toolbar button unselected hover
"div.tbo .ob {" + toolbar[3] + "}" + //toolbar button selected
//"div.tbo .ob:hover {}" + //toolbar button selected hover
"";
}



// [2,4,2px outset [2]]
// [background, item hover, border (eg 1px solid black)]
if(menus.length > 1) {
my_skin[my_skin.length] = "" +
///web.archive.org/web/20190621031828/http://menus & spellcheck
"div.dvm {" + menus[2] + "}" + // the border of the drop down formatting menus
"div.dvm > span.spo {" + menus[0] + "}" + // the background of the drop down formatting menu items
"div.dvm > span.spo:hover {" + menus[1] + "}" + // the background of the drop down formatting menu items (hover)
"div[id^='spm_'].sm {" + menus[2] + "}" + // the border of the spell check menu
"div[id^='spm_'].sm > span {" + menus[0] + "}" + // the background of spell check item
"div[id^='spm_'].sm > span:hover {" + menus[1] + "}" + // background of spell check item (hover)


// email auto complete
"div#hm {" + menus[2] + "}" + // dropdown border
//"div#hm span.l { background-color:" + base[1] + "; color:" + base[9] + "; }" + // menu item
//"div#hm span.l:hover { background-color:" + base[2] + "; }" +
"div#hm span.anosel, div#hm span.l {" + menus[0] + "}" + // menu item (chat and without)
"div#hm span.asel, div#hm span.sel {" + menus[1] + "}" +


"div.popup, div.pu {" + menus[2] + "}" + // Gmail roll their own combo box (used for language select and chat status select)
"div.popup > MENU > li a, div.pu > MENU > li a {" + menus[0] + "}" +
"div.popup > MENU > li a:hover, div.pu > MENU > li a:hover {" + menus[1] + "}" +

"div#ham {" + menus[2] + "}" + // the buddy actions submenu
"div#ham > div { background-color:transparent; }" +
"div#ham span.asel, div#ham span.isel {" + menus[1] + "}" + // inactive and active menus
"div#ham span.anosel, div#ham span.inosel {" + menus[0] + "}" +

"div#ctme {" + menus[2] + "}" + // Show in Quick Contacts? dropdown
"div#ctme > div {" + menus[0] + "}" +
"div#ctme > div:hover {" + menus[1] + "}" +

"";
}


// [-moz-border-radius:5px; border:1px solid 9; background-color:2; color:8;,3,3,6]
// [msg at top,more than 30 days will be deleted, display external images, storage details in footer]

if(info.length > 1) {
my_skin[my_skin.length] = "" +
"div > table.rno {" + info[0] + "}" + // the msgs that appear at the top of the screen
// trash/spam page
"div#co div#tbd span#ttw > div {" + info[1] + "}" + // "more than 30 days will be automatically deleted" message on trash/spam page
"div[id^='serd_'] > div {" + info[2] + "}" + //background of display external images panel
"div#ft > div[class='c s b'] {" + info[3] + "}" + // storage details in footer
"div.vtb { border-width:0px; " + info[0] + "}" + // Vacation bar


"";

}




//[border-width:0px; background-color: transparent;, border-style:outset; font-weight:normal; color:" + base[4] + "; border-color:" + base[1] + "; ]
//[main, buttons]
if(webclips.length > 1) {

my_skin[my_skin.length] = "" +
// actual webclips
"div#fb {" + webclips[0] + "}" +
"div#fb .fbd, div#fb .fbe {" + webclips[1] + "}" +
"div#fb td.fbh {" + webclips[2] + "} " + // < > buttons hover (background colour is with rest of form elements)
"#fbv .fbd { -moz-opacity:0.4; }" + // 'disabled' button
"#fbv { padding-top:0px; }" +
"";

}



// if(genSkinCssPref[5]) {
// my_skin[my_skin.length] = "" +
// // email auto complete
// "div#hm { background-color:" + base[2] + "; }" + // dropdown border
// //"div#hm span.l { background-color:" + base[1] + "; color:" + base[9] + "; }" + // menu item
// //"div#hm span.l:hover { background-color:" + base[2] + "; }" +
// "div#hm span.anosel, div#hm span.l { background-color:" + base[1] + "; color:" + base[9] + "; }" + // menu item (chat and without)
// "div#hm span.asel, div#hm span.sel { background-color:" + base[2] + "; }" +
// "";
// }



if(igframe.length > 1) {
//[".png","1px solid #ff0000","9px"]
my_skin[my_skin.length] = "" +
// Skin the ig column border, skinning the contents of the iframe requires chrome rights (different hostname)
"div#gms_ig_div { border-left: " + igframe[1] + "; " + igframe[0] + " border-right: " + igframe[1] + "; margin-right:" + igframe[2] + ";}" + // 9px to compensate for the left inbox border which doesn't count towards the element width with display:table

"";



}




if(genSkinCssPref[1]) {
my_skin[my_skin.length] = "" +
// General stuff on every page
"b.rnd { display: none; }" + // remove all the rounded borders, we can do this with -moz-border-radius
"table.att a > img[src*='?view=att'] { border: 3px solid " + base[3] + "; }" + // Border around attachment images // -moz-image-region:(5px auto auto 5px); }" +


"";
}



//"table.tlc#tb > tbody tr:hover td+td+td > span[id^='_user_']:last-child:after { position:relative; text-indent: -999px; content:attr(id); }" + // email address on hover! doesn't work yet





//"div.bz_mestri:hover { background-color:" + base[4] + "; }" +



if(genSkinCssPref[17]) {
my_skin[my_skin.length] = "" +
// ===== The CSS below skins other scripts (eg greasemonkey scripts)

// Skin 'Persistent Searches' panel and settings dialogue
"div.searchesContainer { background-color:" + base[5] + "; }" +
"div.searchesContainer > div.innerContainer { background-color:" + base[2] + "; }" +
"div.searchesContainer > div.innerContainer .divider { background-color:" + base[4] + "; }" +
"div.searchesBlock { background-color:" + base[5] + "; }" +
"div.searchesBlock > div.searchesBlockList, div.searchesBlock > div.editLink { background-color:" + base[2] + "; }" +

// Skin 'Conversation Preview' panel
".PV_buttons { background-color:" + base[2] + "; }" +

"";
}













my_skin[my_skin.length] = "" +

//view message page
"div#co > div > div#rh { background-color:transparent; }" + // remove white background from adverts

".ctl { background-image:url(chrome://gmskins/skin/card_tl.png); }" + // top left
".ctop { background-image:url(chrome://gmskins/skin/card_top.png); }" + // top centre
".ctr { background-image:url(chrome://gmskins/skin/card_tr.png); }" + // top right
".cb { background-image:url(chrome://gmskins/skin/card_left.png); }" + // left middle
".cb2 { background-image:url(chrome://gmskins/skin/card_left2.png); background-color:transparent; }" + // left middle 2
//"#compose_form.cf .cb2, #compose_form.cf.cb2 { background-image:none; }" + // left middle 2 (when replying to a message)
".cbtl,.cbl { background-image:url(chrome://gmskins/skin/card_bl.png); }" + // bottom left
".cbot { background-image:url(chrome://gmskins/skin/card_bot.png); }" + // bottom centre
".cbtr,.cbr { background-image:url(chrome://gmskins/skin/card_br.png); }" + // bottom right
".stl { background-image:url(chrome://gmskins/skin/card_stl.png); }" + // left of closed thread
"table[id^='mf_'] { background-color:transparent; }" + // remove blue bottom on reply and draft page

// chat status
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child { overflow:hidden; }" + // this is to remove white background from status icon
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/available_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/available_white1.gif); }" +
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/busy_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/busy_white1.gif); }" +
"table#bzprestbl > tbody > tr[id^='_pro_'] > td:first-child > img#bzmeimg[src='im/idle_ltblue1.gif'] { padding-left:17px; background-image:url(http://mail.google.com/mail/im/idle_white1.gif); }" +


"span[style*='url(im/divein_active.gif)'] { background-image:url(http://mail.google.com/mail/images/triangle.gif); }" + // buddy list menu arrow, change the blue one to black
"img[src='im/checkmark_blue.gif'] { padding-left:9px; background-image:url('chrome://gmskins/skin/checkmark_black.gif'); width:0px; height:9px; }" + // replace blue checkbox with our own

// inbox/calendar tabs at top left
"table.ccc { background: none; }" +

"";










return my_skin.join("");

}



function gms_genIgCss(ig, base) { // generate css to be applied to the www.google.com/ig frame
// [background, header, header border, link]
// 3, 4, 5, 7
//ig[0]
return "" +
"body { background-color:" + ig[0] + ";}" +
"td#c_1 h2 td  { background-color:" + ig[1] + ";}" + // background of header
"td#c_1 h2 table { border-color:" + ig[2] + "; }" + // border on top of header
//"body > div.modbox, body > div.modbox_e { background-color:" + base[2] + "; }" + // background on drag
//"body > div.modbox h2 td, body > div.modbox_e h2 td { background-color:" + base[3] + "; }" + // header border on drag (_e is for when editing prefs)
//"body > div.modbox h2 table, body > div.modbox_e h2 table { border-color:" + base[5] + "; }" + // border on top of header on drag
"a[href=\"#\"] { color:" + ig[3] + "; }" + // js anchors
//"center > div#ehdr + div + table { background-color:" + base[5] + "; }" + // background of undo remove panel box

//"select { background-color:" + base[1] + "}" + // selects
//"button, input[type=\"submit\"] { background-color:" + base[2] + "}" + // buttons 
//"button:hover, input[type=\"submit\"]:hover { background-color:" + base[1] + ";}" + // buttons:hover

"div#gms_ig_cust { color:" + ig[3] + "; background-color:" + ig[1] + "; border-color:" + ig[2] + ";}" + // the customize message we have added
".modbox { background-color:transparent; }" +
//"img.mdel { display:none; }"
//"img.mdel:before { content:\"close\"; }" +
"";


}




//0 = form bg
//1 = background
//1 = zebra 1
//2 = zebra 2
//3 = msg hover
//4 = logo hover
//5 = header/footer



new gms_skin("default","#C6DBFF",
	"div#gms_ig_div { border-left: 1px solid rgb(195, 217, 255); background-color:rgb(224, 236, 255); border-right: 1px solid rgb(195, 217, 255); margin-right:9px;}",
	"body { background-color:#F0F3FF;}");



//unread, read (zebra off or zebra on stripe 1), read (zebra on stripe 2), hover, horizontal border
//[0,2,1,3,1]




// [unread, read (zebra off or zebra on stripe 1), read (zebra on stripe 2), hover, horizontal border]
//["background-color:0;","background-color:2;","background-color:1;","background-color:3;","border-bottom-color:1;"]

// [top header, bottom footer, vertical inbox rule]
//["background-color:[5]; -moz-border-radius:17px 17px 0px 0px;","background-color:[5]; -moz-border-radius:0px 0px 15px 15px;","border-left-color:[5];"]



//formelements
//[button, button hover, select, select option headings, textbox, textbox hover, textbox focus, popup background, popup hover]
//["background-color:2;","background-color:1;","background-color:1;","font-weight:bold; background-color:2;","border-color: 2; background-color:0;","border-color: 7; background-color: 0;","border-color: 3; background-color:white;","background-color:2;","background-color:3;"]




//logo,stars,messages,headerfooter,foo,base,genSkinCssPref,extra_css


// new gms_skin("brown",
// 		"#7F4F37",
// 		gms_genSkinCss(
// 			["#E5E0DA"],
// 			["chrome://gmskins/skin/gmail-noaa.png","129px","59px"],
// 			["mac_0.gif","mac_1.gif","1"],
// 			["background-color:#F5F3F1;","background-color:#CDC1B6;","background-color:#E5E0DA;","background-color:#AF7A57;","border-bottom-color:#E5E0DA;"],
// 			["background-color:#7F4F37; -moz-border-radius:17px 17px 0px 0px;","background-color:#7F4F37; -moz-border-radius:0px 0px 15px 15px;","border-left-color:#7F4F37;"],
// 			["-moz-border-radius: 10px 10px 0px 0px; background-color:#7F4F37;","background-color:#CDC1B6;","background-color:#7F4F37;"],
// 			["background-color:#CDC1B6;","background-color:#E5E0DA;","background-color:#E5E0DA;","font-weight:bold; background-color:#CDC1B6;","border-color: #CDC1B6; background-color:#F5F3F1;","border-color: #4D4136; background-color: #F5F3F1;","border-color: #AF7A57; background-color:white;","background-color:#CDC1B6;","background-color:#AF7A57;"],
// 			[""],
// 			"",
// 			"",
// 			"",
// 			"",
// 			"",
// 			"",
// 			"",
// 			"",
// 			[""],
// 			["#F5F3F1","#E5E0DA","#CDC1B6","#AF7A57","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"],
// 			[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
// 			""
// 		),
// 		gms_genIgCss(
// 			["#CDC1B6","#A58673","#7F4F37","#4D4136"],
// 			["#F5F3F1","#E5E0DA","#CDC1B6","#CDC1B6","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"]
// 		)
// 	);





// [-moz-border-radius:5px; border:1px solid 9; background-color:2; color:8;,3,3,6]
// [msg at top,more than 30 days will be deleted, display external images, storage details in footer]
//[border-width:0px; background-color: transparent;, border-style:outset; font-weight:normal; color:" + base[4] + "; border-color:" + base[1] + "; ]
//[main, buttons]



// #E5E0DA use as bg for one skin


/*

new gms_skin("mac",
		"#7F4F37",
		gms_genSkinCss(
			["#FFFFFF"],
			["/mac/gmailemail_header1.gif","317px","119px"],
			["mac_0.gif","mac_1.gif","1"],
			["/mac/main_bdy_bg_red.gif","/mac/main_bdy_bg.gif","/mac/main_bdy_bg2.gif","/mac/main_bdy_bg_blue.gif","border-bottom-color:#E5E0DA;"],
			["/mac/box_mtl_ctr.gif","/mac/box_mtl_ctr.gif","border-left-color:#CCC;"],
			["-moz-border-radius: 10px 10px 0px 0px; background-image:url('chrome://gmskins/skin/mac/box_mtl_ctr.gif');","background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');","background-color:#7F4F37;"],
			["/mac/inactivetab.gif","/mac/activetab.gif","background-color:#E5E0DA;","font-weight:bold; background-color:#CDC1B6;","border-color: #CDC1B6; background-color:#F5F3F1;","border-color: #4D4136; background-color: #F5F3F1;","border-color: #AF7A57; background-color:white;"], //,"background-color:#CDC1B6;","background-color:#AF7A57;"],
			["","/mac/btn.png","/mac/btn_over.png","109px","22px"],
			["background-image:url('chrome://gmskins/skin/mac/inactivetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#929292;","border-color:#0023B2;","background-image:url('chrome://gmskins/skin/mac/activetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#0023B2;","4px","/mac/auction-bg.gif","/mac/box_mtl_ctr.gif","#cccccc","1px solid #cccccc","#CCCCCC","1px solid #aaaaaa"],
			["/mac/box_mtl_ctr.gif","/mac/main_bdy_bg_red.gif","/mac/auction-bg.gif","/mac/main_bdy_bg_blue.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/toolbar.gif","background-color:#dddddd; border-color:#bbbbbb;","#eeeeee","#eeeeee"], // no images here!
			["background-color:transparent;","#aaaaaa","border:1px solid #cccccc; background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif","/mac/auction-bg.gif","color:#cccccc;"],
			["border-width:0px; background-color: transparent; background-image:url(chrome://gmskins/skin/mac/feedback.gif);","border-width:0px; background-color:transparent; color:#444;","background-image:url(chrome://gmskins/skin/mac/feedover.gif);"],
			["/mac/auction-bg.gif","1px solid #CCC","9px"],
			["#F5F3F1","#E5E0DA","#CDC1B6","#AF7A57","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"],
			[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
			""
		),
		gms_genIgCss(
			["#DDDDDD","#EEEEEE","#BBBBBB","#444444"],
			["#F5F3F1","#E5E0DA","#CDC1B6","#CDC1B6","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"]
		)
	);












// SORRY! This isn't quite ready yet.

new gms_skin("gnome",
		"#7F4F37",
		gms_genSkinCss(
			["#E1E6EE"],
			["/mac/gmailemail_header1.gif","317px","119px"],
			["mac_0.gif","mac_1.gif","1"],
			["/mac/main_bdy_bg_red.gif","/mac/main_bdy_bg.gif","/mac/main_bdy_bg2.gif","/mac/main_bdy_bg_blue.gif","border-bottom-color:#E5E0DA;"],
			["/mac/box_mtl_ctr.gif","/mac/box_mtl_ctr.gif","border-left-color:#7F4F37;"],
			["-moz-border-radius: 10px 10px 0px 0px; background-image:url('chrome://gmskins/skin/mac/box_mtl_ctr.gif');","background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');","background-color:#7F4F37;"],
			["/mac/inactivetab.gif","/mac/activetab.gif","background-color:#E5E0DA;","font-weight:bold; background-color:#CDC1B6;","border-color: #CDC1B6; background-color:#F5F3F1;","border-color: #4D4136; background-color: #F5F3F1;","border-color: #AF7A57; background-color:white;"], //,"background-color:#CDC1B6;","background-color:#AF7A57;"],
			["","/gnome/btn.gif","/gnome/btn_over.gif","130px","35px"],
			["background-image:url('chrome://gmskins/skin/mac/inactivetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#929292;","border-color:#0023B2;","background-image:url('chrome://gmskins/skin/mac/activetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#0023B2;","4px","/mac/auction-bg.gif","/mac/box_mtl_ctr.gif","#cccccc","1px solid #cccccc","#CCCCCC","1px solid #aaaaaa"],
			["/mac/box_mtl_ctr.gif","/mac/main_bdy_bg_red.gif","/mac/auction-bg.gif","/mac/main_bdy_bg_blue.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/toolbar.gif","background-color:#dddddd; border-color:#bbbbbb;","#eeeeee","#eeeeee"], // no images here!
			["background-color:transparent;","#aaaaaa","border:1px solid #cccccc; background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif","/mac/auction-bg.gif","color:#cccccc;"],
			["border-width:0px; background-color: transparent; background-image:url(chrome://gmskins/skin/mac/feedback.gif);","border-width:0px; background-color:transparent; color:#444;","background-image:url(chrome://gmskins/skin/mac/feedover.gif);"],
			"",
			["#F5F3F1","#E5E0DA","#CDC1B6","#AF7A57","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"],
			[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
			""
		),
		gms_genIgCss(
			[""],
			["#F5F3F1","#E5E0DA","#CDC1B6","#CDC1B6","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"]
		)
	);






new gms_skin("sketch",
		"#7F4F37",
		gms_genSkinCss(
			["#FFFFFF"],
			["chrome://gmskins/skin/gmail_sketch.png","201px","58px"],
			["light_0.gif","light_1.gif","1"],
			["/mac/main_bdy_bg_red.gif","/mac/main_bdy_bg.gif","/mac/main_bdy_bg2.gif","/mac/main_bdy_bg_blue.gif","border-bottom-color:#E5E0DA;"],
			["/mac/box_mtl_ctr.gif","/mac/box_mtl_ctr.gif","border-left-color:#CCC;"],
			["-moz-border-radius: 10px 10px 0px 0px; background-image:url('chrome://gmskins/skin/mac/box_mtl_ctr.gif');","background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');","background-color:#7F4F37;"],
			["/mac/inactivetab.gif","/mac/activetab.gif","background-color:#E5E0DA;","font-weight:bold; background-color:#CDC1B6;","border-color: #CDC1B6; background-color:#F5F3F1;","border-color: #4D4136; background-color: #F5F3F1;","border-color: #AF7A57; background-color:white;"], //,"background-color:#CDC1B6;","background-color:#AF7A57;"],
			["","/mac/btn.png","/mac/btn_over.png","109px","22px"],
			["background-image:url('chrome://gmskins/skin/mac/inactivetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#929292;","border-color:#0023B2;","background-image:url('chrome://gmskins/skin/mac/activetab.gif'); border-width: 1px 1px 0px 1px; border-style:solid; -moz-border-radius:4px 4px 0px 0px; border-color:#0023B2;","4px","/mac/auction-bg.gif","/mac/box_mtl_ctr.gif","#cccccc","1px solid #cccccc","#CCCCCC","1px solid #aaaaaa"],
			["/mac/box_mtl_ctr.gif","/mac/main_bdy_bg_red.gif","/mac/auction-bg.gif","/mac/main_bdy_bg_blue.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif"],
			["/mac/toolbar.gif","background-color:#dddddd; border-color:#bbbbbb;","#eeeeee","#eeeeee"], // no images here!
			["background-color:transparent;","#aaaaaa","border:1px solid #cccccc; background-image:url('chrome://gmskins/skin/mac/auction-bg.gif');"],
			["/mac/box_mtl_ctr.gif","/mac/auction-bg.gif","/mac/auction-bg.gif","color:#cccccc;"],
			["border-width:0px; background-color: transparent; background-image:url(chrome://gmskins/skin/mac/feedback.gif);","border-width:0px; background-color:transparent; color:#444;","background-image:url(chrome://gmskins/skin/mac/feedover.gif);"],
			["/mac/auction-bg.gif","1px solid #CCC","9px"],
			["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#000","#000000","#000000","#000000"],
			[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
			""
		),
		gms_genIgCss(
			["#DDDDDD","#EEEEEE","#BBBBBB","#444444"]
		)
	);





*/






// SORRY! This isn't quite ready yet.
/*
new gms_skin("example",
		"preview hex",
		gms_genSkinCss(
			["body css"],
			["logo file","width px","height px"],
			["star_off file","star_on file","star rolloff opacity (0.5)"],
			[unread, read (zebra off or zebra on stripe 1), read (zebra on stripe 2), hover, horizontal border]        // (css)  [0,2,1,3,1]
			[top header, bottom footer, vertical inbox rule], //   ["background-color:[5]; -moz-border-radius:17px 17px 0px 0px;","background-color:[5]; -moz-border-radius:0px 0px 15px 15px;","border-left-color:[5];"]
			[search/filters],
			[button, button hover, select, select option headings, textbox, textbox hover, textbox focus, popup background, popup hover]  // ["background-color:2;","background-color:1;","background-color:1;","font-weight:bold; background-color:2;","border-color: 2; background-color:0;","border-color: 7; background-color: 0;","border-color: 3; background-color:white;","background-color:2;","background-color:3;"]
			[nav]
			[off, hover, on, horizontal spacing ,settings page background, main border/header],  // ["-moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:4;","","-moz-border-radius: 5px 5px 0px 0px; margin:2px; background-color:2;","background-color:2;","border-width:0px; background-color:5;"]

			["#F5F3F1","#CDC1B6","#E5E0DA","#AF7A57","#E5E0DA"],
			["#F5F3F1","#E5E0DA","#CDC1B6","#AF7A57","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"],
			[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
			""
		),
		gms_genIgCss(
			["#F5F3F1","#E5E0DA","#CDC1B6","#CDC1B6","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"]
		)
	);

*/



  new gms_skin("brown","#7F4F37",gms_genSkinCssBland(["#F5F3F1","#E5E0DA","#CDC1B6","#AF7A57","#A58673","#7F4F37","#736250","#4D4136","#26211B","#0F0D0B"],""),gms_genIgCss(["#E5E0DA","#CDC1B6","#CDC1B6","#A58673"]));
   new gms_skin("fade","#ADB59A",gms_genSkinCssBland(["#FAFBF8","#F2F4EC","#E6EBDB","#D8E0C8","#CBD5B5","#ADB59A","#98A088","#666B5B","#33352D","#141512"],""),gms_genIgCss(["#F2F4EC","#E6EBDB","#D8E0C8","#CBD5B5"]));
 new gms_skin("green1","#A5B993",gms_genSkinCssBland(["#F9FCF7","#F0F6EA","#E1EDD7","#D2E4C2","#C2DAAD","#A5B993","#92A482","#616D57","#31372B","#131611"],""),gms_genIgCss(["#F0F6EA","#E1EDD7","#D2E4C2","#C2DAAD"]));
 new gms_skin("green2","#A8CD8F",gms_genSkinCssBland(["#FAFEF7","#F1FBE9","#E3F9D4","#D5F5BE","#C6F1A8","#A8CD8F","#95B57E","#637954","#323C2A","#141811"],""),gms_genIgCss(["#F1FBE9","#E3F9D4","#D5F5BE","#C6F1A8"]));
 new gms_skin("green3","#A2BA6E",gms_genSkinCssBland(["#F9FCF3","#EFF6DF","#E0EEC1","#CFE4A1","#BFDB81","#A2BA6E","#8FA461","#606E41","#303720","#13160D"],""),gms_genIgCss(["#EFF6DF","#E0EEC1","#CFE4A1","#BFDB81"]));
   new gms_skin("grey","#7C7A7D",gms_genSkinCssBland(["#F5F4F5","#E4E3E4","#C9C8CA","#AEABAE","#928F93","#7C7A7D","#6E6B6E","#49484A","#252425","#0F0E0F"],""),gms_genIgCss(["#E4E3E4","#C9C8CA","#AEABAE","#928F93"]));
  new gms_skin("lemon","#FEFF8F",gms_genSkinCssBland(["#FDFDF6","#F8F9E7","#F2F3CF","#EAEDB7","#EFEAC2","#FEFF8F","#AAAD77","#72734F","#393A28","#171710"],""),gms_genIgCss(["#F8F9E7","#F2F3CF","#F2F3CF","#EFEAC2"]));
   new gms_skin("lime","#C5E78F",gms_genSkinCssBland(["#FAFDF4","#F0F9E3","#E3F4C8","#D4EDAB","#D2EFA4","#C5E78F","#94AD6B","#637448","#313A24","#14170E"],""),gms_genIgCss(["#F0F9E3","#E3F4C8","#D4EDAB","#D2EFA4"]));
   new gms_skin("mint","#B6C49A",gms_genSkinCssBland(["#FBFDF8","#F5F9EC","#EBF4DB","#E1EDC8","#D6E7B5","#B6C49A","#A1AD88","#6B745B","#363A2D","#151712"],""),gms_genIgCss(["#F5F9EC","#EBF4DB","#E1EDC8","#D6E7B5"]));
   new gms_skin("murk","#7C9174",gms_genSkinCssBland(["#F5F7F4","#E4EAE1","#C9D5C5","#AEC0A7","#92AA89","#7C9174","#6E8067","#495545","#252B22","#0F110E"],""),gms_genIgCss(["#E4EAE1","#C9D5C5","#AEC0A7","#92AA89"]));
 new gms_skin("orange","#FF5F3F",gms_genSkinCssBland(["#FFF7DF","#FFE7CF","#FFD6AF","#FFCB8F","#FF441F","#FF5F3F","#972B2D","#651D3B","#320E48","#140650"],""),gms_genIgCss(["#FFE7CF","#FFD6AF","#FFCB8F","#FF441F"]));
   new gms_skin("pale","#B3BCBB",gms_genSkinCssBland(["#FBFCFC","#F4F6F6","#E9EFEE","#DEE6E5","#D2DDDC","#B3BCBB","#9EA6A5","#696F6E","#353737","#151616"],""),gms_genIgCss(["#F4F6F6","#E9EFEE","#DEE6E5","#D2DDDC"]));
   new gms_skin("pink","#D72053",gms_genSkinCssBland(["#FFCBCF","#FEB0BB","#FF9FB5","#FE5475","#FD2652","#D72053","#BE1D53","#7F1354","#3F0A55","#190455"],""),gms_genIgCss(["#FEB0BB","#FF9FB5","#FE5475","#FD2652"]));
   new gms_skin("plum","#AB668F",gms_genSkinCssBland(["#FAF2F7","#F1DDE9","#E5BCD4","#D79ABE","#C978A8","#AB668F","#975A7E","#653C54","#321E2A","#140C11"],""),gms_genIgCss(["#F1DDE9","#E5BCD4","#D79ABE","#C978A8"]));
new gms_skin("purple1","#B4ACC9",gms_genSkinCssBland(["#FBFAFE","#F4F2FA","#EAE5F7","#DFD8F2","#D4CAED","#B4ACC9","#9F98B2","#6A6577","#35333B","#151418"],""),gms_genIgCss(["#F4F2FA","#EAE5F7","#DFD8F2","#D4CAED"]));
new gms_skin("purple2","#8F5C95",gms_genSkinCssBland(["#F7F1F8","#E9DAEB","#E9D1EF","#BE91C3","#A86CAF","#8F5C95","#7E5183","#543658","#2A1B2C","#110B12"],""),gms_genIgCss(["#E9DAEB","#E9D1EF","#BE91C3","#A86CAF"]));
   new gms_skin("sand","#C0AABA",gms_genSkinCssBland(["#FAF7F9","#F0E9EE","#E2D5DE","#D2BFCD","#C3A9BC","#C0AABA","#BDAAB8","#B7AAB3","#B1AAAF","#000000"],""),gms_genIgCss(["#F0E9EE","#E2D5DE","#D2BFCD","#C3A9BC"]));
    new gms_skin("sea","#9AC3C7",gms_genSkinCssBland(["#F5FAFA","#E5F1F2","#CBE4E6","#B1D5D9","#96C7CC","#9AC3C7","#9CC0C4","#A0B9BB","#A6B2B3","#6D3F03"],""),gms_genIgCss(["#E5F1F2","#CBE4E6","#B1D5D9","#96C7CC"]));
  new gms_skin("slate","#7E7FA0",gms_genSkinCssBland(["#F5F5F9","#E4E4EE","#CACBDE","#AFB0CD","#9495BC","#7E7FA0","#6F708D","#4A4B5E","#25252F","#0F0F13"],""),gms_genIgCss(["#E4E4EE","#CACBDE","#AFB0CD","#9495BC"]));
  new gms_skin("white","#DDDDDD",gms_genSkinCssBland(["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE","#FFFFFF","#000000","#000000","#000000","#000000"],""),gms_genIgCss(["#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE"]));

//new gms_skin("sketch","#DDDDDD",gms_genSkinCss(["chrome://gmskins/skin/mac/gmailemail_header1.gif","201px","58px"],["mac_0.gif","mac_1.gif","1"],[""],["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE","#FFFFFF","#000000","#000000","#000000","#000000"],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],""),gms_genIgCss(["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE","#FFFFFF","#000000","#000000","#000000","#000000"]));
// 
// new gms_skin("sketch","#DDDDDD",gms_genSkinCss(["chrome://gmskins/skin/gmail_sketch.png","201px","58px"],["light_0.gif","light_1.gif","1"],[""],["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE","#FFFFFF","#000000","#000000","#000000","#000000"],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],""),gms_genIgCss(["#FFFFFF","#FFFFFF","#FFFFFF","#FFFFFF","#EEEEEE","#FFFFFF","#000000","#000000","#000000","#000000"]));
// 
// new gms_skin("slatelog","#7E7FA0",gms_genSkinCss(["chrome://gmskins/skin/gmail-noaa.png","129px","59px"],[""],[""],["#F5F5F9","#E4E4EE","#CACBDE","#AFB0CD","#9495BC","#7E7FA0","#6F708D","#4A4B5E","#25252F","#0F0F13"],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],""),gms_genIgCss(["#F5F5F9","#E4E4EE","#CACBDE","#AFB0CD","#9495BC","#7E7FA0","#6F708D","#4A4B5E","#25252F","#0F0F13"]));
// 







//new gms_skin("lime3","Mmmm",gms_genSkinCss(["#F9FDF5","#F0F7E3","#E1F1C9","#D2E9AD","#C2E191","#A5BF7B","#92A96D","#617149","#313824","#13170F"]));
//new gms_skin("snow","Mmmm",gms_genSkinCss(["F8DDDC","EBDCDC","D8DCDA","C3DAD8","AFD9D6","95B8C3","83A3B6","586D96","2C3676","121662"]));
//new gms_skin("mint-old","Mmmm",gms_genSkinCss(["E0DDDC","CED8D1","B2CCBD","94C2AA","77B696","76A288","75947F","747267","72504F","713B41"]));
//new gms_skin("purple3","Mmmm",gms_genSkinCss(["FBF9FF","F2EEFE","E7DDFF","DACCFE","CDBAFD","AE9ED7","9A8CBE","675D7F","332F3F","151319"]));
//new gms_skin("purple4","Mmmm",gms_genSkinCss(["F5F4FA","E4E2F1","C9C6E5","AEA9D7","928CC9","7C77AB","6E6997","494665","252332","0F0E14"]));
//new gms_skin("purple5","Mmmm",gms_genSkinCss(["F6F4FF","E7E1FF","D0C4FF","B7A5FF","9F87FE","8773D8","7765BF","50447F","282240","100E19"]));
//new gms_skin("purple","Mmmm",gms_genSkinCss(["F9F6FC","EEE6F5","DDCEEC","CCB4E2","BA9BD8","9E84B8","8C74A2","5D4E6C","2F2736","131016"]));
//new gms_skin("jam","Red colour",gms_genSkinCss(["#F8EAEC","#EDCACE","EFC2C7","#C9606E","#B62A3D","#94AACE","#89202E","#5B151F","#2E0B0F","#120406"]));
//new gms_skin("blackwhiteyellow","black and white",gms_genSkinCss(["#F9FAF6","#EFF1E7","#E0E3CF","#D0D5B7","#C0C69E","#A3A886","#909577","#60634F","#303228","#131410"]));
//new gms_skin("murkygreen","Murkier green colour",gms_genSkinCss(["#F1F7F1","#DCE9DB","#B9D3B9","#96BD95","#72A671","#618D60","#567D55","#395339","#1D2A1C","#0B110B"]));
//new gms_skin("lime2","mine woo",gms_genSkinCss(["#F2FDEC","#DEFACF","#BEF5A0","#9DF070","#7CEA40","#69C736","#5DB030","#3E7520","#1F3B10","#0C1706"]));
//new gms_skin("grassgreen","mine woo",gms_genSkinCss(["#ECFCEB","#CEF5CD","#9EEC9B","#6CE269","#3BD836","#32B82E","#2CA229","#1E6C1B","#0F360E","#061605"]));
//new gms_skin("nicegreen","Nicer green colour",gms_genSkinCss(["#F0F3EA","#D9DFC8","#B4C093","#8D9F5C","#677F25","#586C1F","#4D5F1C","#344013","#1A2009","#0A0D04"]));
//new gms_skin("greengreen","Green colour",gms_genSkinCss(["F3F6ED","E0E6D1","C2CEA5","A3B577","849C49","70853E","637537","424E25","212712","0D1007"]));
//new gms_skin("copper","mine woo",gms_genSkinCss(["#F5F3F1","#E5E0DA","#CDC1B6","#B3A290","#99826B","#826F5B","#736250","#4D4136","#26211B","#0F0D0B"]));
//new gms_skin("greyscale","mine woo",gms_genSkinCss(["#E7EAEA","#C0CAC9","#839595","#44605F","#052A29","#042423","#04201F","#031515","#010B0A","#010404"]));
//new gms_skin("redkiss","mine woo",gms_genSkinCss(["FBEAED","F5C8D2","EB92A5","E15A78","D6234A","B61E3F","A11A38","6B1225","360913","150407"]));






//var gms_ik;
// "guess" the functions to use
function gms_welcomeMsg() {

	if(gms_language == "en") {
		top.js.P(top.main,["ar",0,"Gmail Skins extension has been installed. Configure on the <span class='lk' id=\"prf_gms_tab\">settings page</span>."]);
	} else {
		top.js.gms_lang_help = "<p>The Javascript behind Gmail is different depending upon which language your account is set to. <p>Different js file versions are used for different languages. English (US) just so happens to be the latest version, so that's what the extension works best with. <p>In order to display the settings menu, your Gmail account language needs to be set to English (US). <p>The skin can be applied no matter what the language (although not all combinations of settings/language have been tested), so it may still work if you change it back again afterwards.";
		top.js.P(top.main,["ar",0,"<div style='text-align:center;'>Gmail Skins extension has been installed.<br> Please <span class='lk' id=\"prf_g\">set your language</span> to <i>English (US)</i> (temporarily) before configuring. <span class='lk' onClick='window.open(\"\",\"\",\"\").document.write(top.js.gms_lang_help);'>Why?</span></div>"]);
	
	}
	
}




function gms_settingGenContent(setting) {

	//alert(setting.type);
	if(setting.type == "bool") {
		
		
		var element_name = "gms_" + setting.name; // make sure we don't add a form element with a name already taken
		
		return "<table cellspacing=0 cellpadding=0><tr><td valign=top><input type=radio onChange='setTimeout(\"top.js.gms_makePreview(document)\",1);' name=" +
		element_name +
		" id=" +
		element_name +
		"_true value=true" +
		((setting.state == 1)?' checked':'') + 
		"><td class=s style=padding-top:2><label for=" +
		element_name +
		"_true><b>" +
		setting.content_array[0] +
		"</b></label> - " +
		setting.content_array[1] +
		"</table><table cellspacing=0 cellpadding=0><tr><td valign=top><input type=radio onChange='setTimeout(\"top.js.gms_makePreview(document)\",1);' name=" +
		element_name +
		" id=" +
		element_name +
		"_false value=false" +
		((setting.state == 0)?' checked':'') + 
		"><td class=s style=padding-top:2><label for=" +
		element_name +
		"_false><b>" +
		setting.content_array[2] +
		"</b></label> - " +
		setting.content_array[3] +
		"</table>";
	
	
	} else if(setting.type == "select") {
		return gms_genSkinMenu();
	} else {
		return setting.content;
	}
	




}

//needs to be accessed after js frame load
top.js.gms_settings = [];

//gms_setting.prototype.__defineGetter__("state", function() { return top.js.GM_getValue(this.name); });
//gms_setting.prototype.__defineSetter__("state", function(value) { return top.js.GM_setValue(this.name,value); });

//window.gms_settings = gms_settings;
function gms_setting(name, type, title, content_array, action_css, action_js, default_value, state) {
	this.name = name;
	this.title = title;
	this.default_value = default_value;
	this.type = type;
	this.action_css = action_css;
	this.action_js = action_js;
	this.content_array = content_array;
	
	if(state == null) {
		this.state = default_value;
	} else {
		this.state = state;
	}
	
	
	gms_settings[this.name] = this; // allows gms_settings.name
	gms_settings[gms_settings.length] = this; // allows gms_settings[i]

	
	//this.state = this.state;
	this.content = gms_settingGenContent(this);
	
	//if(this.content == "") { alert(this.name); }
	//this.content = gms_settingGenContent(this);
	

}


//moves our selection highlight. 
top.js.gms_defaultSel = function(sel) {

	for(var i = 0; i < sel.options.length; i++) {
		sel.options[i].defaultSelected = false;
	}

	sel.options[sel.options.selectedIndex].defaultSelected = true;
}

function gms_genSkinMenu() {
	
	var gms_select_box ="<select size='" + gms_skins.length + "' name='gms_skin_select' onClick='top.js.gms_defaultSel(this); top.js.gms_makePreview(document);' onChange='/*setTimeout(\"top.js.gms_makePreview(document)\",20);*/' onKeyUp='top.js.gms_defaultSel(this);' onKeyPress='setTimeout(\"top.js.gms_makePreview(document)\",20);' id='gms_skin_select'>";
	var gms_pref_skin = gms_settings.skin.state;
	
	for(var i=0; i<gms_skins.length; i++) {	
		var gms_is_option_selected = (gms_skins[i].name == gms_pref_skin)?" selected":""; // find out if the current option should be the default selected
		
		var option_bg = "border-color:" + gms_skins[i].icon + " !important; background-color:" + gms_skins[i].icon + " !important;";
		gms_select_box = gms_select_box + "<option class='gms_selectoption' style='" + option_bg + "' value=" + gms_skins[i].name + gms_is_option_selected + ">" + gms_skins[i].name.replace(/^./, function(c) { return c.toUpperCase() }) + "</option>";  // capitalize first letter

	}
	gms_select_box = gms_select_box + "</select>";
	return gms_select_box;
}






var settings_label_name; //stores name of the settings label, null if no label found

function gms_parseLabels(labels) {

	if(gms_settings.length == 0) { // we only want to create the settings once per session
		
		var settings = []; //we want an array of nulls incase the skin_settings label does not exist
		
		for(var i=0; i<labels.length; i++) {
	
			if(labels[i][0].indexOf("gmskin:") != -1) {
			
				settings_label_name = labels[i][0];
			
				settings = labels[i][0].split(":"); // we don't want the string "skin_settings" in our array
				settings = settings[1].split(",");
				var found = true;
				
				//labels.splice(i);
				//alert("Found Label");
				break; //we will only use the first "skin_settings" label we find
				
				
				//gms_settings[i].state = settings[i+1];
				
			}
			
			
			
		}
		
		
		
		if(!found) { //the label has not been found (first run)
			gms_welcomeMsg();
		}
		
		
		
		
		//if(!settings) alert("no none found"); // skin_settings:pink,1,1,1
		
		
		new gms_setting("skin", "select", "<b>Select Colour/Skin:</b>", "", "", "", "default", settings[gms_settings.length]);
		//gms_settings["skin"].content = gms_genSkinMenu(); //must be done separatly because gms_genSkinMenu uses some properties of skin setting object
		
		// ==========================
		// css for horizontal nav
		// ==========================
		var horizontal_nav_css = "" +
		"div#nav { width: 100%; margin-top:-4ex; padding-top:2px; height:3ex; z-index:1;}" + // move nav up above inbox, and also make it stay on top of compose box
		"div#co { margin-left: 0ex; margin-top:4ex; }" + // push inbox up against left edge of browser, down
		"table#fc > tbody > tr:first-child > td { padding-bottom:4ex; }" + // selects the first tr, used to push content down to make room for nav on compose page
		"td#cm_compose { position:absolute; left: 1ex; width:98%; }" + // shift the compose box left, this line breaks font menu
		"div#nav > div#nbds { width:100%; padding-top:0px;}" + // remove padding to keep inline with 'compose' text
		"div#nav div.nl { float: left; margin:0px; text-align:center; padding-right:8px;}" + // unselected menu items (not contacts)
		"div#nav div.nl > span > img { margin-top:-2px; }" + // nav icons
		"div#nav table.cv { -moz-border-radius: 5px 5px 5px 5px; float:left; width:50px; margin:0px; margin-right:16px;}" + // selected nav option, all four corners rounded //  width:50px; may need to be removed when using new css
		"div#nav table.cv span { text-align:center; margin-left: 8px; margin-right: 8px; }" + // center the text of the selected nav option
		"div#nav > div#nb_2 + div[style^='padding-top'] { padding-top:0px; margin-top:0px; float:left; width:120px;}" + // contacts
		"div#nav > div[id^='nb_'] { padding-top:0px; margin-top:0px; float:left; width:120px;}" + // labels/invites/chat
		"table + div.bz_mesfb { display:none; }" + // hide the contact add box when chat box closed
		"div#nt_3 > table > tbody > tr > td > div#bzrstrmgmt + div { border-bottom:0px; padding-bottom:0px; }" + // this will remove the padding only on the closed chat box
		"";
		new gms_setting("vert_nav", "bool", "<b>Navigation Orientation:</b>", ["Vertical", "Normal behaviour.","Horizontal", "Navigation across top."], ["", horizontal_nav_css], "", 1, settings[gms_settings.length]);
		// ==========================
		
		
		new gms_setting("scroll_nav", "bool", "<b>Scroll Navigation Panel With Page:</b>", ["On", "Normal behaviour.","Off", "Navigation can be accessed no matter how far you scroll down the page."], ["body div#nav { position: absolute;}", "body div#nav { position: fixed;} #bzmesmnu { left: -1000px }"], "", 1, settings[gms_settings.length]); // NOTE: bzmesmnu property is missing ; delibrately as it must not be set !important, this fixes the dissapearing ibeam bug
		
		
		// ==========================
		// css for zebra tables
		// ==========================
		var zebra_tables_css = "" +
		"tr.rr[id$='0'],tr.rr[id$='2'],tr.rr[id$='4'],tr.rr[id$='6'],tr.rr[id$='8'] { background-color: transparent; background-image:none; }" + // /me grumbles about FF1.5 not supporting :nth-child()
		"";
		
		new gms_setting("zebra_tables", "bool", "<b>Zebra stripes on mailbox:</b>", ["Single colour", "Normal behaviour.","Zebra stripes", "Rows of read messages alternate colours."], ["", zebra_tables_css], "", 1, settings[gms_settings.length]);
		// ==========================
		
		
		// ==========================
		// css for more useful attachment icons
		// ==========================
		var attachment_icons_css = "" +
		"table.tlc#tb tr > td > img[title$='.pdf'] { padding-left:17px; width:17px; height:16px; background-image:url('images/pdf.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.txt'] { padding-left:17px; width:17px; height:16px; background-image:url('images/txt.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.xpi'] { padding-left:17px; width:17px; height:16px; background-image:url('chrome://gmskins/skin/mozilla-icon.png'); } " +
		"table.tlc#tb tr > td > img[title$='.doc'],table.tlc#tb tr > td > img[title$='.odt'] { padding-left:17px; width:17px; height:16px; background-image:url('images/doc.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.xls'],table.tlc#tb tr > td > img[title$='.ods'] { padding-left:17px; width:17px; height:16px; background-image:url('images/xls.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.ppt'],table.tlc#tb tr > td > img[title$='.odp'],table.tlc#tb tr > td > img[title$='.pps'] { padding-left:17px; width:17px; height:16px; background-image:url('images/ppt.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.mp3'],table.tlc#tb tr > td > img[title$='.wma'],table.tlc#tb tr > td > img[title$='.ogg'],table.tlc#tb tr > td > img[title$='.wav'],table.tlc#tb tr > td > img[title$='.mid'] { padding-left:17px; width:17px; height:16px; background-image:url('images/sound.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.zip'],table.tlc#tb tr > td > img[title$='.rar'],table.tlc#tb tr > td > img[title$='.7z'],table.tlc#tb tr > td > img[title$='.bz2'],table.tlc#tb tr > td > img[title$='.gz'] { padding-left:17px; width:17px; height:16px; background-image:url('images/zip.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.jpg'],table.tlc#tb tr > td > img[title$='.jpeg'],table.tlc#tb tr > td > img[title$='.png'],table.tlc#tb tr > td > img[title$='.gif'],table.tlc#tb tr > td > img[title$='.bmp'],table.tlc#tb tr > td > img[title$='.tif'] { padding-left:17px; width:17px; height:16px; background-image:url('https://web.archive.org/web/20190621031828/http://mail.google.com/mail/?view=att&disp=thd'); } " +
		
		"table.tlc#tb tr > td > img[title$='.PDF'] { padding-left:17px; width:17px; height:16px; background-image:url('images/pdf.gif'); } " + // for uppercase
		"table.tlc#tb tr > td > img[title$='.TXT'] { padding-left:17px; width:17px; height:16px; background-image:url('images/txt.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.XPI'] { padding-left:17px; width:17px; height:16px; background-image:url('chrome://gmskins/skin/mozilla-icon.png'); } " +
		"table.tlc#tb tr > td > img[title$='.DOC'],table.tlc#tb tr > td > img[title$='.ODT'] { padding-left:17px; width:17px; height:16px; background-image:url('images/doc.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.XLS'],table.tlc#tb tr > td > img[title$='.ODS'] { padding-left:17px; width:17px; height:16px; background-image:url('images/xls.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.PPT'],table.tlc#tb tr > td > img[title$='.ODP'],table.tlc#tb tr > td > img[title$='.PPS'] { padding-left:17px; width:17px; height:16px; background-image:url('images/ppt.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.MP3'],table.tlc#tb tr > td > img[title$='.WMA'],table.tlc#tb tr > td > img[title$='.OGG'],table.tlc#tb tr > td > img[title$='.WAV'],table.tlc#tb tr > td > img[title$='.MID'] { padding-left:17px; width:17px; height:16px; background-image:url('images/sound.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.ZIP'],table.tlc#tb tr > td > img[title$='.RAR'],table.tlc#tb tr > td > img[title$='.7Z'],table.tlc#tb tr > td > img[title$='.BZ2'],table.tlc#tb tr > td > img[title$='.GZ'] { padding-left:17px; width:17px; height:16px; background-image:url('images/zip.gif'); } " +
		"table.tlc#tb tr > td > img[title$='.JPG'],table.tlc#tb tr > td > img[title$='.JPEG'],table.tlc#tb tr > td > img[title$='.PNG'],table.tlc#tb tr > td > img[title$='.GIF'],table.tlc#tb tr > td > img[title$='.BMP'],table.tlc#tb tr > td > img[title$='.TIF'] { padding-left:17px; width:17px; height:16px; background-image:url('https://web.archive.org/web/20190621031828/http://mail.google.com/mail/?view=att&disp=thd'); } " +
		"";
		
		new gms_setting("attach_icons", "bool", "<b>Attachment Paperclip on inbox:</b>", ["Leave as Clippy", "Normal behaviour.","Show the icon of the attachment", "See from your inbox what kind of attachment an email has."], ["", attachment_icons_css], "", 1, settings[gms_settings.length]);
		// ==========================
		
		new gms_setting("display_email", "bool", "<b>Display Your email address:</b>", ["Show", "Normal behaviour.", "Hide", "Paranoia, looking at your inbox will not reveal your email address."], ["","td.trb > b:first-child { display: none; }"], "", 1, settings[gms_settings.length]);
		new gms_setting("display_invite", "bool", "<b>Invite Panel Display:</b>", ["Show", "Normal behaviour.", "Hide", "Remove the panel."], ["body div#nb_1 {display: block;}", "body div#nb_1 {display: none;}"], "", 1, settings[gms_settings.length]);
		
		new gms_setting("display_footer", "bool", "<b>Footer Display:</b>", ["Show", "Normal behaviour.", "Hide", "Disable the footer."], ["", "body div#ft > div {display: none;}"], "", 1, settings[gms_settings.length]);


		new gms_setting("int_ig", "bool", "<b>Integrate <a href='https://web.archive.org/web/20190621031828/http://www.google.com/ig' target='_blank'>http://www.google.com/ig</a></b>", ["No thanks", "Normal behaviour.", "On", "See a column of your personalised google homepage to the right of your inbox."], ["div#gms_ig_div { display:none; } div#tbd { margin-right: 0px; } div#ig_parent { margin-right:0px; display: block; width: auto;}",""], ["","setTimeout('top.js.gms_add_ig(top.js.gms_allImportant(top.js.gms_ig_css),' + force + ')',1);"], 1, settings[gms_settings.length]);
		new gms_setting("ig_width", "bool", "<b>IG column width:", ["Narrow", "Best for screen resolutions of 1024*768 and below.", "Wide", "Best for higher resolutions."], ["div#gms_ig_div { width:250px; } #ig_parent { margin-right:250px; }","div#gms_ig_div { width:320px; } #ig_parent { margin-right:320px; }"], ["",""], 1, settings[gms_settings.length]); // omit div prefix from div#ig_parent, this allows us to remove it cleanly without inbox refresh since div#ig_parent is more specific.
		

//gms_ig_div


		//alert("Created settings");
		gms_applySkin(false,false);
		
	}
	
}




//top.js.P = function(a, b) { if(b[0] == "ct") gms_parseLabels(b[1]); try { Gk(2); pp("JS"); var c = a.name; var d = b[0]; var e = q(a); if (d == "v") { e.dcount = 1; Va("Start"); } else { e.dcount++; } if (d == "e") { if (!Yh && (b[1] && e.dcount != b[1])) { Fa("Arrgh! The page has been corrupted. If you are running security or firewall software, you may have to disable it. " + ob(zc, 19529), true); } vq(c); if (b[2]) { Qr = b[2] - Ge(); } } else { if (nb != c) { if (il(c) || jl(c) && jl(nb)) { ue[c] = 0; return; } } rr(zd[c], a, c, d, b); } ck("JS"); } catch (f) { C(f, "Window " + a.name + " type:" + b[0]); } }
fruit_salad = false; // only add our tab-adding javascript once
if(typeof(P) == "function") {

	gms_realP = P;

	P = function(a, b) {
	
	
		if(b[0] == "ct") {  // this contains the labels
			//alert("parsing labels");
			gms_parseLabels(b[1]);
			

			//alert(b[1].join("\n"));
// Although the label is now hidden with CSS, this is still needed to hide it in the actions -> apply label select box.
			for(var i=b[1].length-1; i>=0; i--) { //go backwards because removing an element from array[2], then skipping to array[3] will not check the new value of array[2], hopefully there will only be 1 settings label
			
				if(b[1][i][0].indexOf("gmskin:") != -1) { // this code is reused, make in to a function
					
					b[1].splice(i,1); // we don't want our settings label to appear on the menu
					
				}
			
			}


			
		
		} else if(b[0] == "p") { 
		
			for(var i = 0; i<b.length; i++) {
				if(b[i][0] == "sx_dl") {
					gms_language = b[i][1];
				}
			}
		
			
			if(gms_language == "en") { // only if the language is correct
			
				if(!fruit_salad) { // yes, only once
					fruit_salad = true;
					apply_the_js();
				}
			
			} else { //language is not en, javascript is different, it is still safe to add css

			}
		
		} else if(b[0] == "ft") { // tip in footer
		//	b[1] = "hello";
		} else if(b[0] == "qu") { // bar for quota
			b[1] = "<span style='display:block; height:14px; margin:auto; border:1px solid black; background-color:#ccc; width:100px;'><span style='display:block; background-color:#666; height:100%; width:" + b[3] + "px;'></span></span>" + "" + b[1];
		}
	
		return gms_realP(a, b); // renaming the function like this may have issues with function.caller used by other functions
	
	}

}



//window. because it needs to be called from other frame
//function gms_applySkin() {
top.js.gms_applySkin = function(single, force) { // force will force the apply of ig_frame (used for when setting a new skin
	//alert(force);
	
	//with(top.js) {
	
	if(gms_settings.length > 0) { //this should be checked somewhere else (if it is ready)
	
	//jt=ca//+"star_off_2.gif";
	//it=ca//+"star_on_2.gif";
	
	
	var gms_css = ["/* Gmail Skins CSS */"];
	
	
	for(var i=0; i < gms_settings.length; i++) {
	
	//alert("in loop with\ni = " + i + "\nname = " + gms_settings[i].name + "\ngms_settings[i].type = " + gms_settings[i].type + "\ngms_settings[i].state = " + gms_settings[i].state);
		//alert(gms_settings[i].state);


		if(gms_settings[i].type == "bool") {
			


			
				if(gms_settings[i].state == 1) {
					gms_css[gms_css.length] = gms_settings[i].action_css[0];
					if(gms_settings[i].action_js[0] != "") {
						eval(gms_settings[i].action_js[0]);
					}
				} else if(gms_settings[i].state == 0) {
					gms_css[gms_css.length] = gms_settings[i].action_css[1];
					if(gms_settings[i].action_js[1] != "") {
						eval(gms_settings[i].action_js[1]);
					}
				} else {
				
				alert("A bool has a state of neither 1 nor 0\n" + gms_settings[i].state);
				
				}


		
		} else if(gms_settings[i].type == "select") {
			
			//gms_addStyle(gms_skins[gms_settings[i].state].css);
			
			if(gms_skins[gms_settings[i].state]) { // just incase the label contains a skin we do not have
				gms_css[gms_css.length] = gms_skins[gms_settings[i].state].css;
				
				if(gms_skins[gms_settings[i].state].ig_css) {
					top.js.gms_ig_css = gms_skins[gms_settings[i].state].ig_css;
				} else {
					top.js.gms_ig_css = "";
				}
			}
			
		}
	}
	
	
	gms_css[gms_css.length] = "" + // Css for pretty select box. Background colours are not defined here but when the select is generated. This is css is always added despite the skin selected.
				
			"option.gms_selectoption { border:none; padding-left:90px; width:515px; background-image:url(chrome://gmskins/skin/optionbg.png); }" + //having a png with alpha seems to make selecting options quite slow
			"option.gms_selectoption:hover, option.gms_selectoption[selected] { border-right:520px solid; border-left:90px solid; width:0px; padding:0px; }" + // be gone pesky blue highlight effect! This is such a hack
			"select#gms_skin_select { background-color:#F5F5F5; width:550px; }";
		
	//widen the column on contacts page
	gms_css[gms_css.length] = "div[id^='cp_'] > table.tlc > col:first-child + col[style*='17ex'] { width: auto; } " +
					"div[id^='cp_'] > table.tlc > tbody > tr > td:first-child + td { width:300px; } ";


	gms_css[gms_css.length] = "div[id^='sc_gmskin:'] { display:none; }"; // hide the settings label using CSS rather than js

	gms_addStyle(gms_css.join(""),single);
	
	
	}
	//}
	

}









top.js.gms_postPref = function() { // rewrite this function, create and delete do very similar things



	var states = [];
	for(i=0; i < gms_settings.length; i++) { // construct an array of all the setting states
		states[states.length] = gms_settings[i].state;
		//alert(gms_settings[i].state);
	}
	
	var gms_label_name = "gmskin:" + states.join(","); //make the label name


	if(gms_label_name != settings_label_name) { // we only delete/re-add the label if a setting has been changed

	//====================================
	//== we need this to construct the url
	//====================================
	var gms_cookie = document.cookie; 
	var start = gms_cookie.indexOf("GMAIL_AT=");
	var end = gms_cookie.indexOf(";",start);
	var gms_GMAIL_AT = gms_cookie.substring(start+9,end);
	
	
	//var url = "https://web.archive.org/web/20190621031828/http://mail.google.com/mail/?&view=up"; // this wasnt working with https, obviously
	var url = window.location.href.split("?")[0];
	//====================================

	
	
	if(settings_label_name) { // the label exists, labels can't be edited so it needs to be deleted before we add the new one
		

		//alert("attempting to delete label: " + settings_label_name);	
	
		var req = new XMLHttpRequest();
		
		var gms_query_string = "act=dc_" +   //dc = delete, cc = create
		settings_label_name +
		"&at=" +
		gms_GMAIL_AT + //top.js.qc() +  //function qc() { return GJ("GMAIL_AT"); }  // needs to be dynamic

		"&sx_dl=en&ix_nt=25&bx_hs=1&bx_sc=0&bx_ns=0&sx_sg=0&sx_sg=&bx_en=0";
		
		req.open('POST', url, true); 	
		req.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
		req.send(gms_query_string);
		
		
	}
	
	
	
	
	
	
	

	var req = new XMLHttpRequest();
	

	
	if(gms_label_name.length <= 40) { // labels are limited to 40 characters
	
		settings_label_name = gms_label_name; // update the label name retrieved from gmail on login
		
		var gms_query_string = "act=cc_" +
		gms_label_name +
		"&at=" +
		gms_GMAIL_AT + //top.js.qc() +  //function qc() { return GJ("GMAIL_AT"); }
		"&sx_dl=en&ix_nt=25&bx_hs=1&bx_sc=0&bx_ns=0&sx_sg=0&sx_sg=&bx_en=0";
	
		req.open('POST', url, true); 	
		req.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
		req.send(gms_query_string);
	
	} else {
	
		alert("Label is too long to be applied");
	
	}

	}

}



function doLabelsFit() {
	var label_inv = top.main.frames[0].document.getElementById("nt_1");
	if(label_inv.offsetTop > (screen.height - 230)) {
		top.js.P(top.main,["ar",0,"Note: You may not be able to view all of your labels when <i>Scroll Navigation Panel With Page</i> is off."]);
	}
}



// This returns an array of the values of each setting form element
top.js.gms_getFormState = function(doc) {
	
	var form_state = [];
	
	for(i=0; i < gms_settings.length; i++) {
	
		switch(gms_settings[i].type) {
		
		
			case "bool": form_state[i] = (doc.getElementById("gms_" + gms_settings[i].name + "_true").checked)?1:0; break;
			case "select": form_state[i] = doc.getElementById("gms_skin_select").options[doc.getElementById("gms_skin_select").selectedIndex].value; break;
			default:;
		}
		
	
	}

	return form_state;
}



top.js.gms_submitPref = function(doc) {

	var form_state = gms_getFormState(doc);
	
	for(i=0; i < gms_settings.length; i++) {
		gms_settings[i].state = form_state[i];
	}
	
	
// 	for(i=0; i < gms_settings.length; i++) {
// 	
// 		switch(gms_settings[i].type) {
// 		
// 		
// 			case "bool": gms_settings[i].state = (doc.getElementById("gms_" + gms_settings[i].name + "_true").checked)?1:0; break;
// 			case "select": gms_settings[i].state = doc.getElementById("gms_skin_select").options[doc.getElementById("gms_skin_select").selectedIndex].value; break;
// 			default:;
// 		}
// 		
// 	
// 	}
	


	gms_applySkin(false,true); // apply the settings
	gms_postPref();

	
	for(var i = 0; i < gms_settings.length; i++) {
	//gms_settings[i].content = gms_settings[i];
		gms_settings[i].content = gms_settingGenContent(gms_settings[i]);
	
	}
	
	
	if(gms_settings["scroll_nav"].state == 0) {
		doLabelsFit();
	}
	
	//gms_settings["skin"].content = gms_genSkinMenu(); // regenerate the menu
	
}





// ==========================================
// === remove whitespace around a string
// ==========================================
function gms_trimWhite(str) {
	return str.replace(/^\s*/, '').replace(/\s*$/, '');
}
// ==========================================





//Er = function(a, b, c, d, e) { if (a) { try { if(d == "pp") { alert(a.f.toString()); } if (a.f(b, c, d, e)) { return; } } catch (f) { C(f, "Handler error: " + d); } } else { } QE.f(b, c, d, e); }


// ====================================================================

// var func1 = "gms_realP";
// var func2 = "Er";
// var func3 = "anon";  // Nl.prototype.f  ?
// var func4 = "Ml";
// var func5 = "yG";


// ==========================================
// === gms_searchFunction:
// === -- func - function to look at (name of function as string, or function.toString()
// === -- line - the line number to look at
// === -- split_on - split the line on this character, form:  around "a" OR between ["a","b"]
// === -- portion - the section of the split line to return
// ===
// === -- returns a string of the name of the function/variable found
// ==========================================
function gms_searchFunction(func,line,split_on,portion) {
	try {

	if(func.length < 10 && func.indexOf("\n") == -1) { //assume we were passed a function name
	
		var the_lines = top.js[func].toString();
	
	} else { //assume we were passed the actual .toString of a function
	
		var the_lines = func;
	
	} 
	

	
	the_lines = the_lines.split("\n"); //break the given function in to seperate lines
	var our_line = the_lines[line]; //get the line we want

	//alert(our_line);
	
	if(typeof(split_on) != "string") { // we want to get the string between these two values
		try {
			
			our_line = our_line.split(split_on[0])[1].split(split_on[1])[0];
		}
		catch(e) { 
			//alert(e); 
		}
		var new_func = our_line;
	
	} else {// we only want to split on one value
	
		our_line = our_line.split(split_on); //split it up on some string - probably "(", as the function name will come just before a bracket
		var new_func = our_line[portion]; // get the bit of the line we want
		
	
	}
	
	
	new_func = gms_trimWhite(new_func);
	
	
	
	if(new_func.length > 4) { 
		//alert("Error, this string may not be a function\n" + new_func + "\n\nfunc = " + func + "\nline = " + line);
		//alert("The current version of Gmailskins is not compatible with your Gmail account. Please check for a new version of gmail skins in a few hours.");
	} else{
		return new_func;
	}
	

	} catch(e) {
	//alert(e);
	}
}




top.js.gms_makePreview = function(doc) {

	var canvas = doc.getElementById("gms_canvas");

	
	var form_state = gms_getFormState(doc);
	var temp_states = [];
	
	for(i=0; i < gms_settings.length; i++) {
		temp_states[i] = gms_settings[i].state; // set states to array
		gms_settings[i].state = form_state[i];
	}




	
	
	gms_applySkin(true, false); // apply the preview CSS to only one frame
	gms_event.initEvent("gmsCanvasUpdate", true, false); // needs to be init each time, I think this is a bug in FF
	canvas.dispatchEvent(gms_event);

	
	for(var i=0; i<gms_settings.length; i++) {
		// set states back
		gms_settings[i].state = temp_states[i];
	}
	
	gms_applySkin(true, false);

}




//alert("lang: " + gms_language);
// start

function apply_the_js() {


func1 = "gms_realP"; // we know this one
func2 = gms_searchFunction(func1,40,"(",0); // on line 28 we find our next step, V0.7.1, this changed to 37, ag ag ag, this changed to 40
func3 = gms_searchFunction(func2,3, [".","("], 0);  // a.g  function, assume a remains the same, we only find g


gms_realEr = top.js[func2];

top.js[func2] = function(a, b, c, d, e) { // our second step is a bit awkward, as it calls the 3rd step dynamically, so we actually need to edit the function to find what our 3rd step

try { 

//Er = function(a, b, c, d, e) {


	if(d == "pp" && typeof gms_generateSetting != "function") { // d=="pp" every time "Settings" is clicked, but we only want to do everything once so check a function we add doesn't exist yet
		//var func3 = a.f;
		//func3_string = a.f.toString(); // we've got the 3rd step, a.f only exists inside this function, and so we had to call it from here
		
		
		func3_string = a[func3].toString(); // we've got the 3rd step, a.f only exists inside this function, and so we had to call it from here
		
		func4 = gms_searchFunction(func3_string,16,"(",0); // This function contains two we want // js.vs
			
		func5 = gms_searchFunction(func4,2,"(",0); // this is the function with c="forwarding and pop" // js.nX
		func_case = gms_searchFunction(func4,7,["=","("],0); // this is the function with the big switch() js.OC
		
		
		
		
		
		

		
		// ===============================================
		// This adds our "gms_tab" to the tab array
		// ===============================================
		
		//ts -> Js -> Ls 
		
		var tab_array_name_parent = gms_searchFunction(func3_string,15,"(",0); // This function contains the name of the array variable
		tab_array_name = gms_searchFunction(tab_array_name_parent,6,["=","["],0);
		
		//var setting_array_name = "Ls";
		
		//setting_array_name = "Ks";
		
		if(top.js[tab_array_name].join("").indexOf("gms_tab") == -1) { // our tab hasn't been added yet	
		//alert("foo");
			top.js[tab_array_name][top.js[tab_array_name].length]="gms_tab";
			//ts=["g","a","l","f","d","gms_tab"];
		}
		// ===============================================
		
		
		
		
		
		// =============================================
		// This adds the html for the "shell" of our tab
		// =============================================
		
		var tab_html_name = gms_searchFunction(func3_string,13,[",",")"],0); // This function contains the name of the array variable
		
		top.js[tab_html_name] = top.js[tab_html_name].replace(/<div id=f><\/div>/,"<div id=f></div><div id=gms_tab></div>"); // add our tab div just after the id=f div (atm this is after the last tab)
	
		// ================================

		
		
		
		
		
		
		
		// ==========================================
		// this edits and reassembles the function with c="forwarding and pop"
		// ==========================================
		
		var new_function_text = window[func5].toString().split("\n"); // array of each line of the function we are editing
		
		new_function_text.splice(0,1).splice(new_function_text.length-1,1); // Remove first and last line, we don't want the function definition included, or else when we add our own there will be two
		
		new_function_text = new_function_text.join("\n");
		
		
		if(top.js[func5].toString().indexOf("Chat\", \"c\", b) +") != -1) {
			var Uf = gms_searchFunction(func5,3,["=","("],0); // the function name we need on the next line (chat is not enabled, this will cause an error if chat is enabled)
		} else {
			var Uf = gms_searchFunction(func5,5,["=","("],0); // the function name we need on the next line (chat is enabled)	
		}
		
		
		new_function_text = new_function_text.replace(/\+ ""/,"+ " + Uf + "(\"Gmail Skins\",\"gms_tab\",b)");  // the Uf(\"Skins bit needs to be dynamic function, (only once or we get dupe tabs, hence no /g), 
		
		
		top.js[func5] = new Function("a", "b", new_function_text);
		
		// ==========================================
		
		
		
		
		
		
		
		
		// ==========================================
		// === This "assembles" the generateSetting function (called from func_case)
		// ==========================================
		//  n(cb,["",title,"", content]);    n = gen_setting1       cb = gen_setting2
		var gen_setting1 = gms_searchFunction(func_case,7,["=","("],0);
		var gen_setting2 = gms_searchFunction(func_case,7,["(",","],0);
		
		var gms_generateSetting_string = "return " + gen_setting1 + "(" + gen_setting2 + ",[\"\",title,\"\", content]);";
		gms_generateSetting = new Function("title","content",gms_generateSetting_string);
	
		//function gms_generateSetting(title,content) {
		//	return n(cb,["",title,"", content]);	
		//}
		
		// ==========================================
	
		
		
		
		
		
		
		
		
		
		// ==========================================
		// === This hijacks the function with the big switch
		// ==========================================
		//alert(func_case);
		gms_realFs = top.js[func_case];
		
		top.js[func_case] = function(a) {
			//alert(a);
			if(a == "gms_tab") { // our tab has been clicked
			
				//(Fs.caller) == Ml     !!!
				
				var b = ["<table class=pe cellspacing=0 cellpadding=8 border=0 width=100%>"]; //[QG]; // needs to be dynamic
				b[b.length]=gms_generateSetting("<h2><u>Gmail skins</u></h2>","This settings tab is here because you have installed the <a href='https://web.archive.org/web/20190621031828/http://gmailskins.mozdev.org/' target='_blank'>Gmail Skins</a> Firefox extension. To remove this tab please disable the extension.");
				b[b.length]=gms_generateSetting("<b>Preview:</b>","<canvas id='gms_canvas' style='border:1px solid black; background-image:url(chrome://gmskins/skin/canvas.png);' width='550' height='250'></canvas>");
				for(var i = 0; i < gms_settings.length; i++) {
				
					b[b.length]=gms_generateSetting(gms_settings[i].title,gms_settings[i].content);
				}
					
				b[b.length] = "<tr><td colspan=3 align=center style=\"padding-top:16\"><button style=font-size:120% type=button id=x>Cancel</button> &nbsp;&nbsp;<button style=font-size:120% type=button onClick='" + "top.js.gms_submitPref(document);" + "'>Apply</button>";
				
				b[b.length] = "<br><p style='font-size:small;'>The Gmail Skins extension is in no way affiliated with or endorsed by Google Inc<br>Gmail and the Gmail logo are registered trademarks of Google Inc</p></table>";  //b[b.length] = Is;
				
				return b.join("");
			
			} else {
			
			return gms_realFs(a);
			
			}
		
		}
		
		// ========================================== end case function
		
		
		
		
		
		// ==========================================
		// === Debug stuff
		// ==========================================
		var func_results = "" +
		"<ul>" +
		"  <li>" + func1 + " (entry point function)" +
		"    <ul>" +
		"      <li>" + func2 +
		"        <ul>" +
		"          <li>a." + func3 + " (this is inside " + func2 + ")" +
		"            <ul>" +
		"              <li>" + tab_html_name + " (this contains the div for each tab)" +
		"              </li>" +
		"              <li>" + tab_array_name_parent +
		"                <ul>" +
		"                  <li>" + tab_array_name + " (this is ['g','a','l','f','d'])" +
		"                  </li>" + 
		"                </ul>" +
		"              </li>" +
		"              <li>" + func4 +
		"                <ul>" +
		"                  <li>" + func5 +
		"                    <ul>" +
		"                      <li>" + Uf +
		"                      </li>" +
		"                    </ul>" +
		"                  </li>" +
		"                  <li>" + func_case + " (the function with the large switch)" +
		"                    <ul>" +
		"                      <li>" + gen_setting1 + " (these are the two used in the gen_setting function)" +
		"                      </li>" +
		"                      <li>" + gen_setting2 + " (these are the two used in the gen_setting function)" +
		"                      </li>" +
		"                    </ul>" +
		"                  </li>" +
		"                </ul>" +
		"              </li>" +
		"            </ul>" +
		"          </li>" +
		"        </ul>" +
		"      </li>" +
		"    </ul>" +
		"  </li>" +
		"</ul>"; // god bless vim!
		
		
		top.js["gms_debug"] = new Function("window.open('').document.write(" + func_results + ");"); // top.js.gms_debug can be called after the settings page has been clicked
		
		
		//window.open("").document.write(func_results);
		// ==========================================
		
		
		
		
		
		
		
		
		
		
		
	}

	return gms_realEr(a, b, c, d, e);


} catch(e) {
alert("1 - " + e);
}

}





// ==========================================================


// end


}



}






function prepareImageSelect(gmail_body ,id_suffix) {


	//var gmail_body = top.frames[0].frames[1].document.getElementsByTagName("body")[0];

	//gms_inbox_table.parentNode.insertBefore(gms_ig_div, gms_inbox_table);
	

	var gms_picasa = document.createElement("iframe");
	gms_picasa.src = "https://web.archive.org/web/20190621031828/http://picasaweb.google.com/home/";
	gms_picasa.id = "picasa_frame";
	gms_picasa.setAttribute("ALLOWTRANSPARENCY","true");
	//gms_ig.setAttribute("height","100%");
	var picasa_css = "body {background-color:transparent; }" +
			"body > *[class^=\"lhcl\"], body > *[id^=\"lhid\"] { display:none;}" +
			"";

	gms_picasa.setAttribute("id_suffix", id_suffix);

	gms_picasa.setAttribute("style","position:fixed; top:0px; left:0px; border:0px; width:100%; height:100%; overflow:hidden; visibility:hidden;");
	gms_picasa.setAttribute("onLoad","var gms_picasa_event = document.createEvent('Events'); gms_picasa_event.initEvent('gmsPicasa', true, false); this.setAttribute('picasa_css', '" + picasa_css + "'); this.dispatchEvent(gms_picasa_event);");
	//gms_picasa.addEventListener("DOMContentLoaded", function(e) { alert("loaded"); var gms_picasa_event = document.createEvent('Events'); gms_picasa_event.initEvent('gmsPicasa', true, false); gms_picasa.dispatchEvent(gms_picasa_event); } ,false);
	
	gmail_body.appendChild(gms_picasa);
	




}



function insert_toolbar(id_suffix, gms_smileys) {

	//alert("ht" + id_suffix);

	if(document.getElementById("tb_Bold" + id_suffix) && !document.getElementById("smileyContainer" + id_suffix)) {

	var before = document.getElementById("ht" + id_suffix);


	var newSpan = document.createElement('span');
	
	newSpan.className = "tbr";

	//You can enable the insert html menu by uncommenting the two lines below.

	newSpan.innerHTML = "" +
	"<img title='Insert HTML' onmousedown='return false' id='gms_inserthtml' class='tbb' style='background-image:none;' src='chrome://gmskins/skin/button_html.png' />" +
	"<img title='Insert Table' onmousedown='return false' id='gms_inserttable" + id_suffix + "' class='tbb' style='background-image:none;' src='chrome://gmskins/skin/button_table.gif' />" +
	"<img title='Insert Image' onmousedown='return false' id='gms_insertimage" + id_suffix + "' class='tbb' style='background-image:none;' src='chrome://gmskins/skin/button_camera.gif' />" +
	"<img title='Insert Smiley' onmousedown='return false' id='gms_insertsmiley" + id_suffix + "' class='tbb' style='background-image:none;' src='chrome://gmskins/skin/button_smile.gif' />" +
	"<img title='Insert from Picasa' onmousedown='return false' id='gms_insertpicasa" + id_suffix + "' class='tbb' style='background-image:none;' src='chrome://gmskins/skin/button_picasa.png' />" +
	"";
	
	
	before.parentNode.insertBefore(newSpan, before);
	
//	document.getElementById("gms_insertimage" + id_suffix).addEventListener('click', function() { var url = prompt("Image url?","http://"); if(url) document.getElementById("hc" + id_suffix).contentDocument.execCommand("insertimage", false, url); }, true);
//	document.getElementById("gms_inserthtml").addEventListener('click', function() { try { var html = prompt("\nPlease note that: \n  - This feature is for advanced users.\n  - Gmail strips certain html before sending a message \n\n\n  - Some html may even crash firefox (eg frameset element)\n\nHTML?","<foo></foo>"); if(html) document.getElementById("hc" + id_suffix).contentDocument.execCommand("inserthtml", false, html); } catch(e) { alert(e); } }, true);
//	document.getElementById("gms_inserttable" + id_suffix).addEventListener('click', function() { try { document.getElementById("hc" + id_suffix).contentDocument.execCommand("inserthtml", false, "<br><table border=1 cellspacing=0><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><br>"); } catch(e) { alert(e); } }, true);
//	document.getElementById("gms_insertsmiley" + id_suffix).addEventListener('click', function() { document.getElementById("smileyContainer" + id_suffix).style.display = "block"; }, true);
	
	document.getElementById("gms_insertimage" + id_suffix).onclick = function() { var url = prompt("Image url?","http://"); if(url) document.getElementById("hc" + id_suffix).contentDocument.execCommand("insertimage", false, url); };
	document.getElementById("gms_inserthtml").onclick = function() { try { var html = prompt("\nPlease note that: \n  - This feature is for advanced users.\n  - Gmail strips certain html before sending a message \n\n\n  - Some html may even crash firefox (eg frameset element)\n\nHTML?","<foo></foo>"); if(html) document.getElementById("hc" + id_suffix).contentDocument.execCommand("inserthtml", false, html); } catch(e) { alert(e); } };
	document.getElementById("gms_inserttable" + id_suffix).onclick = function() { try { document.getElementById("hc" + id_suffix).contentDocument.execCommand("inserthtml", false, "<br><table border=1 cellspacing=0><tr><td>1</td><td>2</td></tr><tr><td>3</td><td>4</td></tr></table><br>"); } catch(e) { alert(e); } };
	document.getElementById("gms_insertsmiley" + id_suffix).onclick = function() { document.getElementById("smileyContainer" + id_suffix).style.display = "block"; };
	document.getElementById("gms_insertpicasa" + id_suffix).onclick = function() { prepareImageSelect(document.getElementsByTagName("body")[0],id_suffix) };
	

	





	//prepareImageSelect();

	






	var smileyContainer = document.createElement('span');
	//smileyContainer.className = "tbr";
	smileyContainer.setAttribute("style","display:none; margin-top:6px; margin-left:86px;");
	//smileyContainer.style.marginLeft = "4px";
	smileyContainer.id = "smileyContainer" + id_suffix;
	



	var smiley_html = [];
	for(var i=0; i<gms_smileys.length; i++) {
		smiley_html[smiley_html.length] = "<IMG id='gms_smiley_" + i + "" + id_suffix + "' title=\"" + gms_smileys[i].title + "\" class='tbb' onmousedown='return false' style='margin-left:0px; margin-top:0px;' src='" + gms_smileys[i].local_url + "' />";
	}
	
	smileyContainer.innerHTML = "" +
	smiley_html.join("") +
	"<img title='Close' class='tbb' src='chrome://gmskins/skin/button_close.gif' id='gms_smiley_close" + id_suffix + "' onmousedown='return false' style='background-image:none;'>" +
	"";
	
	before.parentNode.insertBefore(smileyContainer, null);
	
	//document.getElementById("gms_smiley_close" + id_suffix).addEventListener('click', function() { document.getElementById("smileyContainer" + id_suffix).style.display = "none"; }, true);
	document.getElementById("gms_smiley_close" + id_suffix).onclick = function() { document.getElementById("smileyContainer" + id_suffix).style.display = "none"; };
	
	for(var i=0; i<gms_smileys.length; i++) {
	
		var curr_func_text = "document.getElementById('hc" + id_suffix + "').contentDocument.execCommand('insertimage', false, '" + gms_smileys[i].remote_url + "');" +
					"document.getElementById('smileyContainer" + id_suffix + "').style.display = 'none';";
		document.getElementById("gms_smiley_" + i + "" + id_suffix).onclick = Function(curr_func_text);
	}
	











	
}	



}






function insert_formatting(msg_count) {






	//var formatting_bar = formatting_last_panel.parentNode;
	//<SPAN class="sv"/>
	

	var gms_smileys = [];
	function gms_smiley(title, remote_url, local_url) {
		this.title = title;
		this.local_url = local_url;
		this.remote_url = remote_url;
		gms_smileys[gms_smileys.length] = this;
	}
	
	new gms_smiley(":)","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/8451/mozilla_smile.png","chrome://gmskins/skin/mozilla_smile.png");
	new gms_smiley(":(","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/2321/mozilla_frown.png","chrome://gmskins/skin/mozilla_frown.png");
	new gms_smiley(";)","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/7131/mozilla_wink.png","chrome://gmskins/skin/mozilla_wink.png");
	new gms_smiley(":p","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/8295/mozilla_tongueout.png","chrome://gmskins/skin/mozilla_tongueout.png");
	new gms_smiley(":D","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/9563/mozilla_laughing.png","chrome://gmskins/skin/mozilla_laughing.png");
	new gms_smiley(";]","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/3773/mozilla_embarassed.png","chrome://gmskins/skin/mozilla_embarassed.png");
	new gms_smiley(":S","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/6925/mozilla_undecided.png","chrome://gmskins/skin/mozilla_undecided.png");
	new gms_smiley(":o","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/7843/mozilla_surprised.png","chrome://gmskins/skin/mozilla_surprised.png");
	new gms_smiley("*kiss*","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/4449/mozilla_kiss.png","chrome://gmskins/skin/mozilla_kiss.png");
	new gms_smiley(":@","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/5397/mozilla_yell.png","chrome://gmskins/skin/mozilla_yell.png");
	new gms_smiley("8)","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/4861/mozilla_cool.png","chrome://gmskins/skin/mozilla_cool.png");
	new gms_smiley("o:)","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/9265/mozilla_innocent.png","chrome://gmskins/skin/mozilla_innocent.png");
	new gms_smiley(":'(","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/7675/mozilla_cry.png","chrome://gmskins/skin/mozilla_cry.png");
	new gms_smiley(":x","https://web.archive.org/web/20190621031828/http://img223.imageshack.us/img223/2521/mozilla_sealed.png","chrome://gmskins/skin/mozilla_sealed.png");
	



	//alert(msg_count);
	if(msg_count > 0) {
		for(var i=0; i < msg_count; i++) {
			insert_toolbar("_" + i, gms_smileys);
		}
	} else {
		insert_toolbar("_compose", gms_smileys);
	}


	
	//document.getElementById("ht_compose").addEventListener('click', add_smileys, true);
	
}









if(window.document.location.href.match(/name=js/) && window.frameElement && window.frameElement.name == "js") {


	var gms_event = document.createEvent("Events");
	





	//gms_testme();
	//window.addEventListener("load", gms_start(), false);
	window.onload = gms_start();
	
//} else if(!window.document.location.href.match(/loading/)) { //we don't want to apply skin to the loading page
} else {

	// TEST with this
	//document.addEventListener("DOMContentLoaded", functionname, null);
	












// ============ Add our toolbar items

if(document.getElementById("msgs")) {
	document.getElementById("msgs").addEventListener("DOMNodeRemoved", 
		function(e) {
			var msg_count = document.getElementById("msgs").lastChild.id.split("_")[1]; // this tells us how many messages there are, and therefore how many formatting toolbars we need to check for
			insert_formatting(msg_count);	
		},
	false);	

} else if(document.getElementById("tm_FontName_compose")) {
	insert_formatting(0);
	setInterval("insert_formatting(0);",2000);

}












	// ============ Allow MMB click on a message to open in new window
	if(document.getElementById("w_0")) {


		window.addEventListener("click", 
					function(e) {
		
						if(e.button == 1 && (e.target.parentNode.id.substring(0,2) == "w_" || e.target.parentNode.parentNode.id.substring(0,2) == "w_")) { 
							gms_e_click = document.createEvent("MouseEvents");
							gms_e_click.initMouseEvent("mousedown", 1, 1, 
										window, 1,
										e.screenX, e.screenY, e.clientX, e.clientY, 	
										0, 0, 1, 0, // we want to simulate shift click 
										0, e.target);

							e.target.dispatchEvent(gms_e_click);
						} 
					},
		false);
	}
	// =============



	// ============= Allow mouse wheel to scroll labels
	if(document.getElementById("nt_0")) { // The labels box is on the page, but it might not be open

		window.addEventListener("DOMMouseScroll", function(e) {
			if(document.defaultView.getComputedStyle(document.getElementById("nav"),null).getPropertyValue("position") == "fixed") { // only if the nav is fixed

				if(document.getElementById("nt_0") && document.getElementById("nt_0").nextSibling && document.getElementById("nt_0").nextSibling.style.display != "block") { // check the labels box exists, is open, and hasn't already been made scrollable
					var label_contents = document.getElementById("nt_0").nextSibling;
					label_contents.setAttribute("style","overflow: hidden; display: block;");
					label_contents.firstChild.setAttribute("style","display:block; margin-top:0px;");
					
					label_contents.firstChild.addEventListener('DOMMouseScroll', function(e) { 
						//alert(e.currentTarget.style.marginTop);
						//alert(parseInt(e.currentTarget.style.marginTop));
						
						if(parseInt(document.defaultView.getComputedStyle(e.currentTarget.parentNode,null).getPropertyValue("height")) > 60 || e.detail < 0) { // this stops the label box from being wound up too small
							
							e.currentTarget.style.marginTop = parseInt(e.currentTarget.style.marginTop) - (e.detail*6);
						
						}



						if(parseInt(e.currentTarget.style.marginTop) > 0) {
						
							e.currentTarget.style.marginTop = 0;
						}

						

					}, false);
					
				}
			}

		}, false);
	
	}
	// ============
	


	// ============= Auto close menu boxs (lables, chat, invites)

	if(document.getElementById("nt_0")) {

	
		window.addEventListener("click", 
					function(e) {
					
						if(top.js.gms_settings["vert_nav"].state == 0) { // we only want to auto close the menus when using horizontal nav
	
							var menu_ids = ["0","1","3"]; // labels, invite, chat
							for(var i = 0; i < menu_ids.length; i++) {
								var curr_menu = document.getElementById("nt_" + menu_ids[i]); // the clickable header
								var curr_container = document.getElementById("nb_" + menu_ids[i]); // the contaning div
								if(curr_menu.nextSibling) {  // true only if the menu is open
									if(menu_ids[i] == "0" || !(curr_container.compareDocumentPosition(e.target) & 16)) { // We don't want to collapse the menu if a containing element has been clicked, except when it's the labels menu
									
									var gms_e_click = document.createEvent("MouseEvents");
									gms_e_click.initMouseEvent("mousedown", 1, 1, 
												window, 1,
												e.screenX, e.screenY, e.clientX, e.clientY,	
												0, 0, 0, 0,
												0, curr_menu);
									
		
									curr_menu.dispatchEvent(gms_e_click); // simulate a click on the menu header to close it
									}
								}
		
							}
						}
					},
		false);
	}

	// ============




	// ============ Insert the ig frame
	top.js.gms_add_ig = function (ig_css, force) {
		//alert("force: " + force);
		for(var i=0; i<top.frames[0].frames.length; i++) {

			var gms_inbox_row = top.frames[0].frames[i].document.getElementById("w_0");

			if(gms_inbox_row) { 

				if(force && top.frames[0].frames[i].document.getElementById("gms_ig")) { // we force when a settings change takes place
				//delete current iframe
					var say_goodbye = top.frames[0].frames[i].document.getElementById("gms_ig_div");
					say_goodbye.parentNode.removeChild(say_goodbye);
				}
				
				if(!top.frames[0].frames[i].document.getElementById("gms_ig")) { 

					
				
					try {


						var gms_inbox_table = top.frames[0].frames[i].document.getElementById("tbd");

						var gms_ig_div = document.createElement("div");
						
						if(!gms_ig_div.id) { // check first just incase gmail ever adds its own id (redundant)
							gms_ig_div.id = "gms_ig_div"; //this makes it easier to disable the ig column without requiring a refresh
						}
						//gms_ig_td.setAttribute("rowspan","100");
						gms_ig_div.setAttribute("style","width:250px; float:right; height:100%;");
						gms_inbox_table.style.marginRight = "250px"; // make room for our ig column
						gms_inbox_table.parentNode.id = "ig_parent"; // this element has no id and giving it one makes it much easier to remove the styles we are about to apply when the user turns the ig panel off (so they don't have to refresh their inbox for settings to take affect)
						gms_inbox_table.parentNode.style.display = "table"; // we don't want the ig column to protrude over the footer 
						gms_inbox_table.parentNode.style.width = "100%"; // this sets the width as display:table messes it up
						top.frames[0].frames[i].document.getElementsByTagName("body")[0].style.overflowX = "hidden"; // width:100% makes the horizontal scrollbar appear ARGH
	
						gms_inbox_table.parentNode.insertBefore(gms_ig_div, gms_inbox_table);
						

						var gms_ig = document.createElement("iframe");
						gms_ig.src = "https://web.archive.org/web/20190621031828/http://www.google.com/ig/";
						gms_ig.id = "gms_ig";
						gms_ig.setAttribute("ALLOWTRANSPARENCY","true");
						gms_ig.setAttribute("height","100%");
						gms_ig.setAttribute("style","border:0px; width:100%; height:100%; opacity:0; visibility:hidden;");
						gms_ig.setAttribute("onLoad","var gms_igStyle_event = document.createEvent('Events'); gms_igStyle_event.initEvent('gmsIgStyle', true, false); this.setAttribute('ig_css', '" + ig_css + "'); this.dispatchEvent(gms_igStyle_event);");
						//gms_ig.addEventListener("DOMContentLoaded", function(e) { var gms_igStyle_event = document.createEvent('Events'); gms_igStyle_event.initEvent('gmsIgStyle', true, false); gms_ig.dispatchEvent(gms_igStyle_event); } ,false);
						
						gms_ig_div.appendChild(gms_ig);
						//alert(gms_ig.document);
						


					} catch(e) { alert(e) }
				}
			}
	
		}

		if(!gms_ig) {

			setTimeout("top.js.gms_add_ig(top.js.gms_allImportant(top.js.gms_ig_css)," + force + ")",500); // if the inbox html is not ready yet, try again
		}

	}
	//top.js.gms_add_ig(document);

	// ============


	
	if(top.js && typeof top.js.gms_applySkin == "function" && !document.getElementById('gms_style')) { // DOMContentLoaded   ???
		//alert(document.documentElement.parentNode.documentElement.parentNode.nodeName);
		if(document.getElementById('nav')) {
			parent.top.js.gms_applySkin(false, false);
		}
	}
	
}
}
