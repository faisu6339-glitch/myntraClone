<%@ include file="db.jsp" %>
<%
  String name = request.getParameter("name");
  String phone = request.getParameter("phone");
  String address = request.getParameter("address");
  String pincode = request.getParameter("pincode");
  String paymentMethod = request.getParameter("paymentMethod");
  String paymentDetails = request.getParameter("paymentDetails");
  String orderSummary = request.getParameter("orderSummary");
  String totalAmount = request.getParameter("totalAmount");

  try {
    PreparedStatement ps = conn.prepareStatement(
      "INSERT INTO orders(name, phone, address, pincode, payment_method, payment_details, order_summary, total_amount) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
    );
    ps.setString(1, name);
    ps.setString(2, phone);
    ps.setString(3, address);
    ps.setString(4, pincode);
    ps.setString(5, paymentMethod);
    ps.setString(6, paymentDetails);
    ps.setString(7, orderSummary);
    ps.setDouble(8, Double.parseDouble(totalAmount));

    int i = ps.executeUpdate();
    if (i > 0) {
      out.println("success");
    } else {
      out.println("error");
    }
  } catch (Exception e) {
    out.println("Error: " + e);
  } finally {
    conn.close();
  }
%>
