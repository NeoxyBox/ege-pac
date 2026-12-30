// Ege University library split proxy (unofficial, ES5).
// Only listed HTTP(S) destinations use the university proxy.
// No campus-wide proxying, no DNS lookups for unrelated hosts.
var EGE_PROXY = "PROXY 155.223.64.100:8080; DIRECT";
var EGE_DOMAINS = [
    "aappublications.org",
    "acm.org",
    "acs.org",
    "aip.org",
    "akademiksunum.com",
    "akademisyenonline.com",
    "ams.org",
    "annualreviews.org",
    "apa.org",
    "app.expertpath.com",
    "atif.sobiad.com",
    "bioone.org",
    "blackwell-synergy.com",
    "blackwellpublishing.com",
    "blackwellreference.com",
    "bmj.com",
    "bookcites.com",
    "cabdirect.org",
    "cambridge.org",
    "cas.org",
    "clarivate.com",
    "clinicalkey.com",
    "cochranelibrary.com",
    "compass.astm.org",
    "dataturkey.com.tr",
    "degruyter.com",
    "eastview.com",
    "eb.com",
    "ebooklibrary.org",
    "ebrary.com",
    "ebsco.com",
    "ebscohost.com",
    "elsevier.com",
    "emerald.com",
    "emeraldinsight.com",
    "eosmanlica.com",
    "eurekaselect.com",
    "gale.com",
    "galegroup.com",
    "idealonline.com.tr",
    "identity.bsigroup.com",
    "ieee.org",
    "igi-global.com",
    "iop.org",
    "isiknowledge.com",
    "jove.com",
    "jstor.org",
    "kelime.com",
    "kluweronline.com",
    "knowledge.bsigroup.com",
    "legal.com.tr",
    "legalbank.net",
    "lexiqamus.com",
    "mhmedical.com",
    "micromedexsolutions.com",
    "mildata.net",
    "muse.jhu.edu",
    "muteferriqa.com",
    "nature.com",
    "nejm.org",
    "oclc.org",
    "oreilly.com",
    "oup.co.uk",
    "oup.com",
    "ovid.com",
    "oxford-digitalreference.com",
    "oxforddnb.com",
    "oxfordjournals.org",
    "oxfordreference.com",
    "oxfordscholarlyeditions.com",
    "oxfordscholarship.com",
    "palgrave-journals.com",
    "pnas.org",
    "proquest.com",
    "rsc.org",
    "sagepub.com",
    "sciencedirect.com",
    "sciendo.com",
    "scitation.org",
    "scopus.com",
    "serialssolutions.com",
    "springer.com",
    "springer.de",
    "springerlink.com",
    "tandfonline.com",
    "taylorandfrancis.com",
    "taylorfrancis.com",
    "theguideturkey.com",
    "thieme-connect.com",
    "thieme.com",
    "turcademy.com",
    "uptodate.com",
    "webofknowledge.com",
    "webofscience.com",
    "wikilala.com",
    "wiley.com",
    "wileydigitalarchives.com",
    "wolterskluwer.com",
    "worldbank.org",
    "worldscientific.com"
];
var EGE_EXACT = ["ebys.ege.edu.tr", "hbys.ege.edu.tr", "www.hbys.ege.edu.tr"];
var EGE_IP_RANGES = [
    [
        "195.145.59.0",
        "255.255.255.0"
    ],
    [
        "140.234.29.0",
        "255.255.255.0"
    ],
    [
        "194.27.216.0",
        "255.255.255.0"
    ],
    [
        "195.155.145.0",
        "255.255.255.0"
    ],
    [
        "63.89.64.0",
        "255.255.255.0"
    ],
    [
        "155.223.130.45",
        "255.255.255.255"
    ],
    [
        "155.223.130.50",
        "255.255.255.255"
    ],
    [
        "155.223.130.51",
        "255.255.255.255"
    ],
    [
        "155.223.63.101",
        "255.255.255.255"
    ]
];

function FindProxyForURL(url, host) {
    if (!/^https?:\/\//i.test(url)) return "DIRECT";
    host = host.toLowerCase().replace(/\.$/, "");
    var i, domain;
    for (i = 0; i < EGE_EXACT.length; i++) {
        if (host === EGE_EXACT[i]) return EGE_PROXY;
    }
    for (i = 0; i < EGE_DOMAINS.length; i++) {
        domain = EGE_DOMAINS[i];
        if (host === domain || dnsDomainIs(host, "." + domain)) return EGE_PROXY;
    }
    // Legacy IP rules apply only to literal IPv4 addresses, not DNS results.
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        for (i = 0; i < EGE_IP_RANGES.length; i++) {
            if (isInNet(host, EGE_IP_RANGES[i][0], EGE_IP_RANGES[i][1])) return EGE_PROXY;
        }
    }
    return "DIRECT";
}
