/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/use-static-query/
 */

import * as React from "react"
import PropTypes from "prop-types"
import { useStaticQuery, graphql, Link } from "gatsby"

import Header from "./header"

const Layout = ({ children }) => {
  const data = useStaticQuery(graphql`
    query SiteTitleQuery {
      site {
        siteMetadata {
          title
        }
      }
    }
  `)

  return (
    <>
      <Header siteTitle={data.site.siteMetadata?.title || `Title`} />
      <div style={{}}>
        <main>{children}</main>
        <footer className="border-t py-8 px-4 text-center text-sm text-gray-600">
          <p>FacturaAgil es un servicio de MORENO GUALLICHICO BORIS MARCO</p>
          <p>RUC: 1718363938001</p>
          <p>Verde Cruz E17-199 y Nicolás Cortez, Itchimbia, Quito, Ecuador</p>
          <p>Teléfono: +593 99 988 9593 · Correo: admin@factura-agil.com</p>
          <p>
            <Link to="/politica-privacidad" className="underline">
              Política de privacidad
            </Link>
          </p>
        </footer>
      </div>
    </>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
