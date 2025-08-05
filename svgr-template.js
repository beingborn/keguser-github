const template = (variables, { tpl }) => {
    const IconComponentName = variables.componentName.slice(3);

    return tpl`
        const ${IconComponentName} = ({ size = 24, ...props}) => (
            ${variables.jsx}  
        );
 
        export default ${IconComponentName}
    `;
};

module.exports = template;
