export const organization = {
  id: 'arturo',
  level: 'Dirección',
  name: 'Director general',
  role: 'Director general',
  initials: 'AA',
  type: 'director',

  functions: [
    'Liderar la visión estratégica y la cultura de servicio.',
    'Representar a Mr. Fix-it ante clientes, aliados y proveedores.',
    'Dirigir las coordinaciones y asegurar la sostenibilidad del negocio.',
    'Tomar decisiones finales sobre inversión, crecimiento y calidad.',
  ],

  children: [
    // ========================================================
    // VENTAS Y MARKETING
    // ========================================================

    {
      id: 'ventas',
      level: 'Coordinación',
      name: 'Coordinador de ventas y marketing',
      role: '2 auxiliares a cargo',
      initials: 'CV',
      type: 'coordinator',

      functions: [
        'Liderar la estrategia comercial y de marketing.',
        'Coordinar las actividades de ventas y atención al cliente.',
        'Supervisar los pedidos y las acciones de comunicación comercial.',
        'Dar seguimiento a metas comerciales y experiencia del cliente.',
      ],

      children: [
        {
          id: 'aux-ventas',
          level: 'Auxiliar',
          name: 'Auxiliar de ventas y atención al cliente',
          role: 'Ventas y atención',
          initials: 'AV',
          type: 'assistant',

          functions: [
            'Atender y orientar a los clientes en el punto de venta.',
            'Presentar productos, accesorios y servicios disponibles.',
            'Apoyar el proceso de ventas y cierre de operaciones.',
            'Mantener una atención clara, cercana y organizada.',
          ],
        },

        {
          id: 'aux-pedidos',
          level: 'Auxiliar',
          name: 'Auxiliar de pedidos y marketing',
          role: 'Pedidos y marketing',
          initials: 'AP',
          type: 'assistant',

          functions: [
            'Gestionar pedidos de productos y accesorios.',
            'Apoyar campañas y actividades de marketing.',
            'Actualizar información comercial y catálogos.',
            'Dar seguimiento a solicitudes provenientes de canales digitales.',
          ],
        },
      ],
    },

    // ========================================================
    // TÉCNICOS
    // ========================================================

    {
      id: 'tecnicos',
      level: 'Coordinación',
      name: 'Coordinador de técnicos',
      role: '2 auxiliares a cargo',
      initials: 'CT',
      type: 'coordinator',

      functions: [
        'Coordinar las actividades del equipo técnico.',
        'Supervisar los diagnósticos y procesos de reparación.',
        'Controlar la calidad de los trabajos realizados.',
        'Distribuir las tareas de hardware y software según la necesidad.',
      ],

      children: [
        {
          id: 'aux-software',
          level: 'Auxiliar',
          name: 'Auxiliar de mantenimiento de software',
          role: 'Software',
          initials: 'AS',
          type: 'assistant',

          functions: [
            'Diagnosticar fallas relacionadas con software.',
            'Realizar actualizaciones, restauraciones y configuraciones.',
            'Apoyar la recuperación y optimización de dispositivos.',
            'Documentar los procedimientos realizados.',
          ],
        },

        {
          id: 'aux-hardware',
          level: 'Auxiliar',
          name: 'Auxiliar de mantenimiento de hardware',
          role: 'Hardware',
          initials: 'AH',
          type: 'assistant',

          functions: [
            'Diagnosticar fallas físicas de los dispositivos.',
            'Realizar desmontaje, reparación y reemplazo de componentes.',
            'Utilizar herramientas técnicas de forma segura.',
            'Verificar el funcionamiento del equipo después de cada intervención.',
          ],
        },
      ],
    },

    // ========================================================
    // RECURSOS HUMANOS
    // ========================================================

    {
      id: 'rrhh',
      level: 'Coordinación',
      name: 'Coordinador de RRHH',
      role: '2 auxiliares a cargo',
      initials: 'RH',
      type: 'coordinator',

      functions: [
        'Coordinar los procesos de gestión humana.',
        'Acompañar la selección, contratación e inducción del personal.',
        'Promover el desarrollo y bienestar del equipo.',
        'Dar seguimiento a políticas y procesos laborales.',
      ],

      children: [
        {
          id: 'aux-sst',
          level: 'Auxiliar',
          name: 'Auxiliar de salud y seguridad en el trabajo',
          role: 'Seguridad y salud en el trabajo',
          initials: 'ST',
          type: 'assistant',

          functions: [
            'Apoyar las actividades de seguridad y salud en el trabajo.',
            'Identificar riesgos asociados con las labores del taller.',
            'Promover prácticas de prevención y autocuidado.',
            'Apoyar el seguimiento a incidentes y acciones preventivas.',
          ],
        },

        {
          id: 'aux-gh',
          level: 'Auxiliar',
          name: 'Auxiliar de gestión humana',
          role: 'Gestión humana',
          initials: 'GH',
          type: 'assistant',

          functions: [
            'Apoyar los procesos administrativos de gestión humana.',
            'Organizar documentación del personal.',
            'Apoyar actividades de capacitación y bienestar.',
            'Dar seguimiento a procesos internos del equipo.',
          ],
        },
      ],
    },

    // ========================================================
    // FINANZAS
    // ========================================================

    {
      id: 'financiero',
      level: 'Coordinación',
      name: 'Coordinador financiero',
      role: '2 auxiliares a cargo',
      initials: 'CF',
      type: 'coordinator',

      functions: [
        'Coordinar la planeación y el control financiero.',
        'Supervisar registros contables y movimientos económicos.',
        'Controlar presupuestos, compras y obligaciones.',
        'Generar información para apoyar la toma de decisiones.',
      ],

      children: [
        {
          id: 'aux-contable',
          level: 'Auxiliar',
          name: 'Auxiliar contable',
          role: 'Contabilidad',
          initials: 'AC',
          type: 'assistant',

          functions: [
            'Registrar y organizar movimientos contables.',
            'Apoyar conciliaciones y controles financieros.',
            'Preparar documentación para los procesos contables.',
            'Mantener actualizados los soportes de ingresos y gastos.',
          ],
        },

        {
          id: 'aux-compras',
          level: 'Auxiliar',
          name: 'Auxiliar de compras',
          role: 'Compras',
          initials: 'CP',
          type: 'assistant',

          functions: [
            'Gestionar solicitudes de compra.',
            'Dar seguimiento a proveedores y pedidos.',
            'Apoyar el control de inventario e insumos.',
            'Verificar condiciones de compra y recepción de productos.',
          ],
        },
      ],
    },
  ],
}