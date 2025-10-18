/**
 * @prettier
 */
import React from "react"
import PropTypes from "prop-types"
import SwaggerUILogo from "../assets/logo_small.svg"

const Logo = ({ height = 40, className = "" }) => (
  <SwaggerUILogo height={height} className={className} />
)

Logo.propTypes = {
  height: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  className: PropTypes.string,
}

export default Logo
