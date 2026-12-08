This module has all the mechanics to support product configuration. It
serves as a base dependency for configuration interfaces, such as
`product_configurator_sale` or `website_product_configurator`.

By itself, it offers a configuration wizard in the back-end and the basis to
generate, validate and update configured products:

- Inhibition of the automatically created variants on configurable products.
- Extension of the attribute lines to offer required, custom and multiple
  selection values.
- Configuration / compatibility rules between attribute values.
- Separation of the attributes in configuration steps.
- Images for the intermediate and final configurations.
- Management of the configuration sessions, also for external configurators.
- Helper methods required by any configuration module.
