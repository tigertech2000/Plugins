var LoanCalculator = LoanCalculator || {};

LoanCalculator.calculateLoanDetails = function (executionContext) {
    var formContext = executionContext.getFormContext();

    // Get values
    var loanAmount = formContext.getAttribute("ef_loanamount")?.getValue() || 0;
    var tenure = formContext.getAttribute("ef_loantenure")?.getValue() || 0;
    var interestRate = formContext.getAttribute("ef_interestrate")?.getValue() || 0;

    // Calculate Interest Amount
    var interestAmount = loanAmount * (interestRate / 100) * tenure;

    // Processing Fee = 1% of Loan Amount
    var processingFee = loanAmount * 0.01;

    // Total Repayment
    var totalRepayment = loanAmount + interestAmount + processingFee;

    // Set Processing Fee
    if (formContext.getAttribute("ef_processingfee1")) {
        formContext.getAttribute("ef_processingfee1").setValue(processingFee);
        formContext.getAttribute("ef_processingfee1").setSubmitMode("always");
    }

    // Set Total Repayment
    if (formContext.getAttribute("ef_totalrepayment")) {
        formContext.getAttribute("ef_totalrepayment").setValue(totalRepayment);
        formContext.getAttribute("ef_totalrepayment").setSubmitMode("always");
    }
};