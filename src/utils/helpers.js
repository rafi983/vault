// Extract domain name from URL
export function extractDomain(url) {
  try {
    // Add protocol if not present
    let formattedUrl = url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      formattedUrl = "https://" + url;
    }

    const urlObj = new URL(formattedUrl);
    return urlObj.hostname.replace("www.", "");
  } catch (error) {
    return url;
  }
}

// Extract site name from URL (capitalize first letter of domain)
export function extractSiteName(url) {
  const domain = extractDomain(url);
  const siteName = domain.split(".")[0];
  return siteName.charAt(0).toUpperCase() + siteName.slice(1);
}

// Get initials from site name (first 2 characters)
export function getInitials(name) {
  return name.substring(0, 2).toUpperCase();
}

// Validate URL format
export function isValidUrl(url) {
  try {
    let formattedUrl = url;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
      formattedUrl = "https://" + url;
    }
    new URL(formattedUrl);
    return true;
  } catch (error) {
    return false;
  }
}

// Validate password (at least 6 characters)
export function isValidPassword(password) {
  return password.length >= 6;
}

